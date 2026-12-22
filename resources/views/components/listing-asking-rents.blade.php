@props(['rents', 'price' => null, 'city' => null, 'variant' => 'pdf'])
@php
    $eur = fn ($amount, int $decimals = 0) => '€ '.number_format((float) $amount, $decimals, ',', '.');
    $period = \Carbon\CarbonImmutable::createFromFormat('!Y-m', $rents['period'])->locale(app()->getLocale())->translatedFormat('F Y');
    $noteClass = $variant === 'web' ? 'prose muted' : 'small';
@endphp
<div class="card">
    @if ($variant === 'web')
        <h2>{{ __('pdf.asking_rents_heading') }}</h2>
    @endif
    <p @class(['prose' => $variant === 'web']) style="margin:0;">
        {{ __('pdf.asking_rents_line', [
            'city' => $city,
            'period' => $period,
            'median' => $eur($rents['median_rent_eur']),
            'surface' => $rents['median_surface_m2'],
            'per_m2' => $eur($rents['median_per_m2_eur'], 2),
            'quarter' => $eur($rents['cheapest_quarter_eur']),
        ]) }}
        @if ($price !== null && $price < $rents['cheapest_quarter_eur'])
            {{ __('pdf.asking_rents_low_price') }}
        @endif
    </p>
    <p class="{{ $noteClass }}" style="margin:0.4em 0 0;">
        {{ __('pdf.asking_rents_note', ['n' => number_format($rents['listings'], 0, ',', '.')]) }}
        {{ __('pdf.asking_rents_source') }}:
        <a href="{{ $rents['source_url'] }}" rel="noopener noreferrer" style="color:inherit;">{{ $rents['source_name'] }}, {{ $period }}</a> (CC BY 4.0).
    </p>
</div>
