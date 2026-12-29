<?php

use App\Http\Controllers\ListingController;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json(['ok' => true]));

// Health voor Streats HQ op /api/cockpit-health (op dehuurradar.nl gaat alleen /api naar Laravel, de rest naar Nuxt).
// Alleen met de juiste X-Health-Token, anders 404 (CockpitHealthController).
Route::get('/cockpit-health', \App\Http\Controllers\CockpitHealthController::class)->middleware('throttle:30,1')->name('cockpit.health');

// Welke tijdelijke marktbron de site nu moet vermelden (null = uitgezet of verlopen).
Route::get('/market-sources', fn () => response()->json([
    'huurmonitor' => \App\Support\HuurmonitorAskingRents::currentEdition(),
]))->middleware('throttle:60,1');

Route::post('/analyze', [ListingController::class, 'analyze'])
    ->middleware((string)config('listing.analyze_throttle'));

// Aanmeldformulier voor verhuurplatforms; max 5 per 10 minuten per IP. Token eerst ophalen (spamcheck).
Route::get('/platform-aanmelding/token', [\App\Http\Controllers\PlatformApplicationController::class, 'token'])
    ->middleware('throttle:30,1');
Route::post('/platform-aanmelding', [\App\Http\Controllers\PlatformApplicationController::class, 'store'])
    ->middleware('throttle:5,10');
