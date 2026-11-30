<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Validatie voor POST /api/platform-aanmelding.
 * `referentie_code` is een honeypot (verborgen veld) en `form_token` het servertoken; beide checkt de controller.
 */
class PlatformApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'platform_name' => ['required', 'string', 'max:120'],
            'website_url' => ['required', 'url:http,https', 'max:255'],
            'safety_url' => ['nullable', 'url:http,https', 'max:255'],
            'description' => ['required', 'string', 'min:20', 'max:1000'],
            'contact_name' => ['required', 'string', 'max:120'],
            'contact_role' => ['nullable', 'string', 'max:120'],
            'contact_email' => ['required', 'email', 'max:190'],
            'message' => ['nullable', 'string', 'max:2000'],
            'consent' => ['accepted'],
            'locale' => ['sometimes', 'string', 'in:nl,en'],
            'referentie_code' => ['nullable', 'string', 'max:255'],
            'form_token' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function attributes(): array
    {
        return [
            'platform_name' => 'naam platform',
            'website_url' => 'website',
            'safety_url' => 'link naar veiligheidspagina',
            'description' => 'korte beschrijving',
            'contact_name' => 'naam contactpersoon',
            'contact_role' => 'functie',
            'contact_email' => 'e-mailadres',
            'message' => 'toelichting',
            'consent' => 'toestemming',
        ];
    }
}
