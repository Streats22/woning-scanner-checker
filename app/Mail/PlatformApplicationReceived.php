<?php

namespace App\Mail;

use App\Models\PlatformApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PlatformApplicationReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public PlatformApplication $application)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Nieuwe platform-aanmelding: '.$this->application->platform_name,
            replyTo: [new Address($this->application->contact_email, $this->application->contact_name)],
        );
    }

    public function content(): Content
    {
        return new Content(text: 'mail.platform-application');
    }
}
