<?php

namespace Tests\Feature;

use App\Mail\PlatformApplicationReceived;
use App\Models\PlatformApplication;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PlatformApplicationTest extends TestCase
{
    use RefreshDatabase;

    private function validPayload(array $overrides = []): array
    {
        return array_merge([
            'platform_name' => 'Huurwoningen.nl',
            'website_url' => 'https://www.huurwoningen.nl',
            'safety_url' => 'https://www.huurwoningen.nl/content/veiligheid/',
            'description' => 'Huurplatform sinds 2010 met woningen van makelaars en particuliere verhuurders.',
            'contact_name' => 'Test Persoon',
            'contact_role' => 'Online Marketeer',
            'contact_email' => 'test@example.com',
            'message' => 'Graag opnemen in de FAQ.',
            'consent' => true,
            'locale' => 'nl',
            'bedrijf_fax' => '',
            'elapsed_ms' => 15000,
        ], $overrides);
    }

    public function test_valid_application_is_stored_and_mailed(): void
    {
        Mail::fake();

        $this->postJson('/api/platform-aanmelding', $this->validPayload())
            ->assertCreated()
            ->assertJson(['ok' => true]);

        $app = PlatformApplication::sole();
        $this->assertSame('Huurwoningen.nl', $app->platform_name);
        $this->assertSame('nieuw', $app->status);
        $this->assertNotNull($app->mailed_at);

        Mail::assertSent(PlatformApplicationReceived::class, function ($mail) {
            return $mail->hasTo('info@streatsdesign.nl')
                && $mail->hasReplyTo('test@example.com');
        });
    }

    public function test_honeypot_is_silently_ignored(): void
    {
        Mail::fake();

        $this->postJson('/api/platform-aanmelding', $this->validPayload(['bedrijf_fax' => 'spam']))
            ->assertCreated();

        $this->assertSame(0, PlatformApplication::count());
        Mail::assertNothingSent();
    }

    public function test_too_fast_submission_is_silently_ignored(): void
    {
        Mail::fake();

        $this->postJson('/api/platform-aanmelding', $this->validPayload(['elapsed_ms' => 800]))
            ->assertCreated();

        $this->assertSame(0, PlatformApplication::count());
        Mail::assertNothingSent();
    }

    public function test_requires_consent_and_valid_fields(): void
    {
        $this->postJson('/api/platform-aanmelding', $this->validPayload([
            'consent' => false,
            'website_url' => 'geen-url',
            'contact_email' => 'geen-mail',
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['consent', 'website_url', 'contact_email']);

        $this->assertSame(0, PlatformApplication::count());
    }

    public function test_rendered_mail_contains_details(): void
    {
        $app = PlatformApplication::create([
            'platform_name' => 'Huurwoningen.nl',
            'website_url' => 'https://www.huurwoningen.nl',
            'safety_url' => null,
            'description' => 'Beschrijving van het platform.',
            'contact_name' => 'Test Persoon',
            'contact_email' => 'test@example.com',
        ]);

        $text = (new PlatformApplicationReceived($app))->render();

        $this->assertStringContainsString('Platform: Huurwoningen.nl', $text);
        $this->assertStringContainsString('(niet ingevuld)', $text);
    }
}
