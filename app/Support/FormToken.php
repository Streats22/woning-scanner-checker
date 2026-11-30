<?php

namespace App\Support;

use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Str;

/**
 * Versleuteld, eenmalig formuliertoken tegen spam.
 * De server zet het tijdstip erin, dus een bot kan de invultijd niet vervalsen en zonder token
 * (direct POSTen zonder de pagina te laden) komt er niets binnen.
 */
final class FormToken
{
    public const OK = 'ok';
    public const INVALID = 'invalid';
    public const TOO_FAST = 'too_fast';
    public const EXPIRED = 'expired';
    public const REUSED = 'reused';

    public function __construct(
        private int $minSeconds = 3,
        private int $maxSeconds = 7200,
    ) {
    }

    public static function issue(string $form): string
    {
        return Crypt::encryptString(json_encode([
            'f' => $form,
            't' => time(),
            'n' => Str::random(16),
        ]));
    }

    public function check(?string $token, string $form): string
    {
        if (! is_string($token) || $token === '') {
            return self::INVALID;
        }

        try {
            $data = json_decode(Crypt::decryptString($token), true, flags: JSON_THROW_ON_ERROR);
        } catch (DecryptException|\JsonException) {
            return self::INVALID;
        }

        if (($data['f'] ?? null) !== $form || ! is_int($data['t'] ?? null) || ! is_string($data['n'] ?? null)) {
            return self::INVALID;
        }

        $age = time() - $data['t'];
        if ($age < $this->minSeconds) {
            return self::TOO_FAST;
        }
        if ($age > $this->maxSeconds) {
            return self::EXPIRED;
        }

        // Eenmalig: hetzelfde token twee keer insturen telt als spam.
        if (! Cache::add('form-token:'.$data['n'], 1, $this->maxSeconds + 60)) {
            return self::REUSED;
        }

        return self::OK;
    }
}
