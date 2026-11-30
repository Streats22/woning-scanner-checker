<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PlatformApplication extends Model
{
    protected $fillable = [
        'platform_name',
        'website_url',
        'safety_url',
        'description',
        'contact_name',
        'contact_role',
        'contact_email',
        'message',
        'locale',
        'status',
        'mailed_at',
    ];

    protected function casts(): array
    {
        return [
            'mailed_at' => 'datetime',
        ];
    }
}
