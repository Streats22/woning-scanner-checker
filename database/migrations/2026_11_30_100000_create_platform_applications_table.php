<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Aanmeldingen van verhuurplatforms die genoemd willen worden in de FAQ of op /huursites.
 * Niets wordt automatisch gepubliceerd: Robin beoordeelt elke aanmelding handmatig.
 */
return new class () extends Migration {
    public function up(): void
    {
        Schema::create('platform_applications', function (Blueprint $table) {
            $table->id();
            $table->string('platform_name', 120);
            $table->string('website_url', 255);
            $table->string('safety_url', 255)->nullable();
            $table->text('description');
            $table->string('contact_name', 120);
            $table->string('contact_role', 120)->nullable();
            $table->string('contact_email', 190);
            $table->text('message')->nullable();
            $table->string('locale', 5)->default('nl');
            $table->string('status', 20)->default('nieuw');
            $table->timestamp('mailed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('platform_applications');
    }
};
