<?php

use Illuminate\Database\QueryException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Fouten naar Streats HQ (Sites › site › Fouten). Doet niets zonder COCKPIT_ERRORS_URL/TOKEN.
        $exceptions->report(function (Throwable $e) {
            app(\App\Support\CockpitErrorReporter::class)->report($e);
        });

        $exceptions->shouldRenderJsonWhen(function (Request $request, Throwable $e) {
            return $request->is('api/*') || $request->expectsJson();
        });

        $exceptions->render(function (QueryException $e, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            report($e);

            $hint = 'Voer database-migraties uit: php artisan migrate';

            return response()->json([
                'message' => config('app.debug') ? $e->getMessage() : $hint,
            ], 500);
        });
    })->create();
