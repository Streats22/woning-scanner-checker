<?php

namespace Tests\Feature;

use App\Mail\PlatformApplicationReceived;
use App\Models\PlatformApplication;
use App\Support\FormToken;
use Illuminate\Support\Facades\Crypt;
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
            'referentie_code' => '',
            'form_token' => $this->tokenAged(10),
        ], $overrides);
    }

    /** Token zoals de server het uitgeeft, maar met een tijdstip van $seconds geleden. */
    private function tokenAged(int $seconds): string
    {
        return Crypt::encryptString(json_encode([
            'f' => 'platform-aanmelding',
            't' => time() - $seconds,
            'n' => bin2hex(random_bytes(8)),
        ]));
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

        $this->postJson('/api/platform-aanmelding', $this->validPayload(['referentie_code' => 'spam']))
            ->assertCreated();

        $this->assertSame(0, PlatformApplication::count());
        Mail::assertNothingSent();
    }

    public function test_too_fast_submission_is_silently_ignored(): void
    {
        Mail::fake();

        $this->postJson('/api/platform-aanmelding', $this->validPayload(['form_token' => $this->tokenAged(0)]))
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

    public function test_token_endpoint_returns_usable_token(): void
    {
        $token = $this->getJson('/api/platform-aanmelding/token')->assertOk()->json('token');

        $this->assertSame(FormToken::TOO_FAST, (new FormToken())->check($token, 'platform-aanmelding'));
        $this->assertSame(FormToken::INVALID, (new FormToken())->check($token, 'ander-formulier'));
    }

    public function test_missing_or_forged_token_is_rejected(): void
    {
        Mail::fake();

        foreach ([null, 'nep-token', $this->tokenAged(3 * 3600)] as $token) {
            $this->postJson('/api/platform-aanmelding', $this->validPayload(['form_token' => $token]))
                ->assertUnprocessable()
                ->assertJsonValidationErrors(['form_token']);
        }

        $this->assertSame(0, PlatformApplication::count());
        Mail::assertNothingSent();
    }

    public function test_reused_token_is_silently_ignored(): void
    {
        Mail::fake();
        $token = $this->tokenAged(10);

        $this->postJson('/api/platform-aanmelding', $this->validPayload(['form_token' => $token]))->assertCreated();
        $this->postJson('/api/platform-aanmelding', $this->validPayload(['form_token' => $token]))->assertCreated();

        $this->assertSame(1, PlatformApplication::count());
        Mail::assertSentCount(1);
    }
}
