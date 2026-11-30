<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Schema;
use Throwable;

/**
 * GET /health voor de Cockpit (copy-paste uit cockpit/resources/snippets/laravel-health).
 *
 * - Alleen met de juiste X-Health-Token (constant-time vergeleken); anders 404, zodat niemand ziet dat hij bestaat.
 * - Geeft nooit geheimen terug: alleen ok/warn/fail per onderdeel, een paar getallen en de versies.
 * - 200 bij ok/warn, 503 bij fail (de Cockpit leest beide).
 */
class CockpitHealthController
{
    public function __invoke(Request $request): JsonResponse
    {
        $expected = (string) config('cockpit-health.token');
        $given = (string) $request->header('X-Health-Token', '');
        if ($expected === '' || ! hash_equals($expected, $given)) {
            abort(404);
        }

        $checks = [
            'database' => $this->check(fn () => $this->database()),
            'cache' => $this->check(fn () => $this->cache()),
            'queue' => $this->check(fn () => $this->queue()),
            'scheduler' => $this->check(fn () => $this->scheduler()),
            'disk' => $this->check(fn () => $this->disk()),
            'mail' => $this->check(fn () => $this->mail()),
        ];
        $status = collect($checks)->contains(fn ($c) => $c['status'] === 'fail') ? 'fail'
            : (collect($checks)->contains(fn ($c) => $c['status'] === 'warn') ? 'warn' : 'ok');
        $deploy = $this->deployInfo();

        return response()->json([
            'status' => $status,
            'checks' => $checks,
            'app' => [
                'name' => config('app.name'),
                'environment' => app()->environment(),
                'version' => config('cockpit-health.version') ?: ($deploy['version'] ?? null),
                'commit' => config('cockpit-health.commit') ?: ($deploy['commit'] ?? null),
                'php' => PHP_VERSION,
                'laravel' => app()->version(),
                'node' => $deploy['node'] ?? null,
            ],
            'deploy' => ['last_at' => $deploy['finished_at'] ?? null, 'commit' => $deploy['commit'] ?? null],
            'generated_at' => now()->toIso8601String(),
        ], $status === 'fail' ? 503 : 200, ['Cache-Control' => 'no-store']);
    }

    /** Een check die zelf een exception gooit, is 'fail' met alleen de klassenaam (geen melding: die kan geheimen bevatten). */
    private function check(callable $check): array
    {
        try {
            return $check();
        } catch (Throwable $e) {
            return ['status' => 'fail', 'message' => class_basename($e)];
        }
    }

    private function database(): array
    {
        $start = microtime(true);
        DB::select('select 1');

        return ['status' => 'ok', 'ms' => round((microtime(true) - $start) * 1000, 1)];
    }

    private function cache(): array
    {
        $key = 'cockpit-health:probe';
        $value = (string) random_int(1, PHP_INT_MAX);
        Cache::put($key, $value, 60);

        return Cache::get($key) === $value ? ['status' => 'ok', 'store' => config('cache.default')] : ['status' => 'fail', 'message' => 'Cache leest niet terug wat er geschreven is'];
    }

    private function queue(): array
    {
        $size = Queue::size();
        $failed = Schema::hasTable('failed_jobs') ? DB::table('failed_jobs')->where('failed_at', '>=', now()->subDay())->count() : null;
        $status = match (true) {
            $size >= (int) config('cockpit-health.queue_fail', 5000) => 'fail',
            $size >= (int) config('cockpit-health.queue_warn', 500) || ($failed ?? 0) > 0 => 'warn',
            default => 'ok',
        };

        return ['status' => $status, 'connection' => config('queue.default'), 'size' => $size, 'failed' => $failed];
    }

    /** De hartslag wordt elke minuut gezet door de geplande taak uit routes-console.php. */
    private function scheduler(): array
    {
        $last = Cache::get('cockpit-health:scheduler');
        if (! $last) {
            return ['status' => 'warn', 'message' => 'Nog geen hartslag van de scheduler'];
        }
        $minutes = now()->diffInMinutes($last, true);

        return ['status' => $minutes > 10 ? 'fail' : ($minutes > 2 ? 'warn' : 'ok'), 'last_run_at' => $last, 'minutes_ago' => (int) $minutes];
    }

    private function disk(): array
    {
        $free = @disk_free_space(base_path());
        $total = @disk_total_space(base_path());
        if (! $free || ! $total) {
            return ['status' => 'warn', 'message' => 'Schijfruimte niet leesbaar'];
        }
        $percent = round($free / $total * 100, 1);

        return ['status' => $percent < 5 ? 'fail' : ($percent < 15 ? 'warn' : 'ok'), 'free_percent' => $percent, 'free_gb' => round($free / 1024 ** 3, 1)];
    }

    /** Alleen of er een echte transport is ingesteld; er wordt geen mail verstuurd. */
    private function mail(): array
    {
        $mailer = (string) config('mail.default');
        $transport = (string) config("mail.mailers.$mailer.transport", $mailer);
        $fake = in_array($transport, ['log', 'array'], true);

        return ['status' => $fake && app()->isProduction() ? 'warn' : 'ok', 'transport' => $transport];
    }

    /** storage/app/cockpit-deploy.json, geschreven door het deploy-script (zie de README). */
    private function deployInfo(): array
    {
        $file = storage_path('app/cockpit-deploy.json');
        $data = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;

        return is_array($data) ? array_map(fn ($v) => is_scalar($v) ? (string) $v : null, $data) : [];
    }
}
