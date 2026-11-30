<?php

// config/cockpit-health.php in de app (copy-paste uit cockpit/resources/snippets/laravel-health).
return [
    // Hetzelfde token als in de Cockpit (Sites › site › Health › Health-token). Leeg = /health geeft 404.
    'token' => env('COCKPIT_HEALTH_TOKEN'),

    // Optioneel: versie en commit. Anders uit storage/app/cockpit-deploy.json (deploy-script).
    'version' => env('APP_VERSION'),
    'commit' => env('APP_COMMIT'),

    // Queue-drempels (aantal wachtende jobs).
    'queue_warn' => (int) env('COCKPIT_HEALTH_QUEUE_WARN', 500),
    'queue_fail' => (int) env('COCKPIT_HEALTH_QUEUE_FAIL', 5000),
];
