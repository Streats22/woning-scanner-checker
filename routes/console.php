<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Hartslag van de scheduler voor de health-check van Streats HQ.
\Illuminate\Support\Facades\Schedule::call(fn () => \Illuminate\Support\Facades\Cache::put('cockpit-health:scheduler', now()->toIso8601String(), 3600))
    ->everyMinute()->name('cockpit-health-heartbeat')->withoutOverlapping();
