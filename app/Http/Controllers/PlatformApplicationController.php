<?php

namespace App\Http\Controllers;

use App\Http\Requests\PlatformApplicationRequest;
use App\Mail\PlatformApplicationReceived;
use App\Models\PlatformApplication;
use App\Support\FormToken;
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
    private const FORM = 'platform-aanmelding';

    /** Geeft een vers formuliertoken; de pagina haalt dit op bij het laden. */
    public function token(): JsonResponse
    {
        return response()
            ->json(['token' => FormToken::issue(self::FORM)])
            ->header('Cache-Control', 'no-store');
    }

    public function store(PlatformApplicationRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Honeypot gevuld of te snel/dubbel verstuurd: doe alsof het gelukt is, zodat bots niets leren.
        $honeypot = filled($data['referentie_code'] ?? null);
        $tokenState = (new FormToken())->check($data['form_token'] ?? null, self::FORM);

        if ($honeypot || in_array($tokenState, [FormToken::TOO_FAST, FormToken::REUSED], true)) {
            Log::info('platform-aanmelding genegeerd als spam', ['honeypot' => $honeypot, 'token' => $tokenState]);

            return response()->json(['ok' => true], 201);
        }

        // Geen of ongeldig/verlopen token: echte bezoekers krijgen een nieuw token en versturen opnieuw.
        if ($tokenState !== FormToken::OK) {
            Log::info('platform-aanmelding geweigerd: token', ['token' => $tokenState]);

            return response()->json([
                'message' => 'Formulier verlopen.',
                'errors' => ['form_token' => [$tokenState]],
            ], 422);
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
