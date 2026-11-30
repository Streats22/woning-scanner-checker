<?php

namespace App\Http\Controllers;

use App\Http\Requests\PlatformApplicationRequest;
use App\Mail\PlatformApplicationReceived;
use App\Models\PlatformApplication;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

/**
 * Aanmeldformulier voor verhuurplatforms (Pararius, Huurwoningen.nl e.d.).
 * Slaat de aanmelding op en mailt hem naar het beheeradres. Publiceren gebeurt altijd handmatig.
 */
class PlatformApplicationController extends Controller
{
    /** Sneller dan dit ingevuld = vrijwel zeker een bot. */
    private const MIN_FILL_MS = 3000;

    public function store(PlatformApplicationRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Spam: honeypot gevuld of te snel verstuurd. Doe alsof het gelukt is, zodat bots niets leren.
        $tooFast = isset($data['elapsed_ms']) && (int) $data['elapsed_ms'] < self::MIN_FILL_MS;
        if (filled($data['bedrijf_fax'] ?? null) || $tooFast) {
            Log::info('platform-aanmelding genegeerd als spam', ['honeypot' => filled($data['bedrijf_fax'] ?? null), 'too_fast' => $tooFast]);

            return response()->json(['ok' => true], 201);
        }

        $application = PlatformApplication::create([
            'platform_name' => trim($data['platform_name']),
            'website_url' => trim($data['website_url']),
            'safety_url' => filled($data['safety_url'] ?? null) ? trim($data['safety_url']) : null,
            'description' => trim($data['description']),
            'contact_name' => trim($data['contact_name']),
            'contact_role' => filled($data['contact_role'] ?? null) ? trim($data['contact_role']) : null,
            'contact_email' => trim($data['contact_email']),
            'message' => filled($data['message'] ?? null) ? trim($data['message']) : null,
            'locale' => $data['locale'] ?? 'nl',
        ]);

        try {
            Mail::to((string) config('services.platform_applications.to'))
                ->send(new PlatformApplicationReceived($application));
            $application->forceFill(['mailed_at' => now()])->save();
        } catch (Throwable $e) {
            // Aanmelding staat al in de database; mailfout niet aan de bezoeker tonen.
            report($e);
        }

        return response()->json(['ok' => true], 201);
    }
}
