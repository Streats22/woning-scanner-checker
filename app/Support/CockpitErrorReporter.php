<?php

namespace App\Support;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\RateLimiter;
use Throwable;

/**
 * Stuurt exceptions naar de Cockpit (POST /api/errors). Copy-paste uit cockpit/resources/snippets/laravel-error-reporter.
 *
 * - Nooit blokkerend: verstuurd ná het antwoord (defer), time-out 2 s, en elke fout wordt ingeslikt.
 * - Stuurt alleen: fingerprint, klasse, melding (ingekort), bestand:regel, een trace zonder argumenten,
 *   de URL zonder query string, omgeving en release. Nooit de request-body, headers, cookies, sessie of gebruiker.
 * - Hooguit 30 meldingen per minuut per app, zodat een foutenstorm de Cockpit niet platlegt.
 */
class CockpitErrorReporter
{
    private static bool $busy = false;

    public function report(Throwable $e): void
    {
        $url = (string) config('cockpit-errors.url');
        $token = (string) config('cockpit-errors.token');
        if (self::$busy || $url === '' || $token === '' || ! config('cockpit-errors.enabled', true)) {
            return;
        }

        try {
            $payload = $this->payload($e);
        } catch (Throwable) {
            return;
        }

        $send = function () use ($url, $token, $payload) {
            if (self::$busy) {
                return;
            }
            self::$busy = true;
            try {
                RateLimiter::attempt('cockpit-errors', 30, fn () => Http::timeout(2)->connectTimeout(1)
                    ->withToken($token)->acceptJson()->asJson()->post($url, $payload), 60);
            } catch (Throwable) {
                // De Cockpit is onbereikbaar of traag: niet erg, de app gaat gewoon door.
            } finally {
                self::$busy = false;
            }
        };

        // Laravel 11+: na het antwoord aan de bezoeker. In de console direct (met dezelfde time-out).
        function_exists('defer') && ! app()->runningInConsole() ? defer($send) : $send();
    }

    /** @return array<string,mixed> */
    private function payload(Throwable $e): array
    {
        $file = $this->relative($e->getFile());
        $request = app()->runningInConsole() ? null : request();

        return [
            'fingerprint' => sha1(get_class($e).'|'.$file.'|'.$e->getLine()),
            'class' => get_class($e),
            'message' => mb_substr($e->getMessage() ?: '(geen melding)', 0, 2000),
            'file' => $file,
            'line' => $e->getLine(),
            'trace' => array_map(
                fn (array $f) => trim($this->relative($f['file'] ?? '?').':'.($f['line'] ?? '?').' '.($f['class'] ?? '').($f['type'] ?? '').($f['function'] ?? '')),
                array_slice($e->getTrace(), 0, 30)
            ),
            'url' => $request?->url(), // zonder query string
            'environment' => app()->environment(),
            'release' => config('cockpit-errors.release'),
            'occurred_at' => now()->toIso8601String(),
        ];
    }

    private function relative(string $file): string
    {
        return ltrim(str_replace([base_path(), '\\'], ['', '/'], $file), '/');
    }
}
