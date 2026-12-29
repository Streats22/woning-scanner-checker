<?php

return [

    /*
    | Eén bron voor rate limiting op beide entrypoints (web + /api) voor analyze.
    */
    'analyze_throttle' => 'throttle:30,1',

    /*
    | Tijdelijk: vraagprijzen per gemeente uit de Huurwens Huurmonitor (App\Support\HuurmonitorAskingRents).
    | Ze verdwijnen vanzelf zodra de editie ouder is dan max_age_days.
    */
    'huurmonitor' => [
        'enabled' => (bool) env('HUURMONITOR_ENABLED', true),
        'max_age_days' => 120,
    ],

];
