Nieuwe aanmelding via dehuurradar.nl/aanmelden-huurplatform

Platform: {{ $application->platform_name }}
Website: {{ $application->website_url }}
Veiligheidspagina: {{ $application->safety_url ?: '(niet ingevuld)' }}

Korte beschrijving:
{{ $application->description }}

Contactpersoon: {{ $application->contact_name }}@if($application->contact_role) ({{ $application->contact_role }})@endif

E-mail: {{ $application->contact_email }}

Toelichting:
{{ $application->message ?: '(geen)' }}

Taal formulier: {{ $application->locale }}
Ontvangen: {{ $application->created_at?->timezone('Europe/Amsterdam')->format('d-m-Y H:i') }}
Aanmelding #{{ $application->id }}

Er wordt niets automatisch gepubliceerd. Beantwoord deze mail om direct de contactpersoon te mailen.
