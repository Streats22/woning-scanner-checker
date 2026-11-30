<?php

// config/cockpit-errors.php in de app (copy-paste uit cockpit/resources/snippets/laravel-error-reporter).
return [
    // Uit = niets versturen (bijvoorbeeld lokaal). Standaard alleen in productie en staging.
    'enabled' => (bool) env('COCKPIT_ERRORS_ENABLED', in_array(env('APP_ENV'), ['production', 'staging'], true)),

    // https://cockpit.example/api/errors en het fouten-token uit Sites › site › Fouten.
    'url' => env('COCKPIT_ERRORS_URL'),
    'token' => env('COCKPIT_ERRORS_TOKEN'),

    // Release (tag of commit): een opgeloste fout gaat weer open als hij terugkomt in een andere release.
    'release' => env('APP_RELEASE', env('APP_COMMIT')),
];
