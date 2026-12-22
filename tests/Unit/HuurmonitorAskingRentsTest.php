<?php

namespace Tests\Unit;

use App\Data\ParsedListingInput;
use App\Services\Report\ListingFactsAssembler;
use App\Services\PriceAnalysisService;
use App\Support\HuurmonitorAskingRents;
use App\Support\RentBenchmarkMap;
use Tests\TestCase;

class HuurmonitorAskingRentsTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $this->travelTo('2026-12-22');
    }

    public function test_every_csv_city_is_a_known_municipality(): void
    {
        $rows = HuurmonitorAskingRents::rows();

        $this->assertNotEmpty($rows);
        $this->assertSame([], array_diff(array_keys($rows), array_keys(RentBenchmarkMap::benchmarks())));
    }

    public function test_returns_figures_with_attribution(): void
    {
        $this->assertSame([
            'period' => '2026-11',
            'listings' => 2375,
            'median_rent_eur' => 2400,
            'cheapest_quarter_eur' => 1850,
            'median_surface_m2' => 75,
            'median_per_m2_eur' => 31.19,
            'source_name' => 'Huurwens Huurmonitor',
            'source_url' => 'https://huurwens.nl/huurmonitor/2026-11',
        ], HuurmonitorAskingRents::forCity('Amsterdam'));
    }

    public function test_alias_resolves_to_municipality(): void
    {
        $this->assertSame(1450, HuurmonitorAskingRents::forCity("'s-Hertogenbosch")['median_rent_eur'] ?? null);
    }

    public function test_hidden_for_unknown_city_and_small_samples(): void
    {
        $this->assertNull(HuurmonitorAskingRents::forCity(null));
        $this->assertNull(HuurmonitorAskingRents::forCity('Emmen'));
        $this->assertNull(HuurmonitorAskingRents::forCity('Katwijk'));
    }

    public function test_hidden_when_disabled_or_outdated(): void
    {
        config(['listing.huurmonitor.enabled' => false]);
        $this->assertNull(HuurmonitorAskingRents::forCity('Amsterdam'));

        config(['listing.huurmonitor.enabled' => true]);
        $this->travelTo('2027-03-30 12:00');
        $this->assertNotNull(HuurmonitorAskingRents::forCity('Amsterdam'));
        $this->travelTo('2027-03-31 12:00');
        $this->assertNull(HuurmonitorAskingRents::forCity('Amsterdam'));
    }

    public function test_market_sources_endpoint_follows_the_same_switch(): void
    {
        $this->getJson('/api/market-sources')
            ->assertOk()
            ->assertExactJson(['huurmonitor' => [
                'period' => '2026-11',
                'source_name' => 'Huurwens Huurmonitor',
                'source_url' => 'https://huurwens.nl/huurmonitor/2026-11',
            ]]);

        config(['listing.huurmonitor.enabled' => false]);
        $this->getJson('/api/market-sources')->assertOk()->assertExactJson(['huurmonitor' => null]);
    }

    public function test_facts_leave_out_asking_rents_for_rooms(): void
    {
        $this->assertNull($this->factsFor('Kamer te huur in Amsterdam, gedeelde keuken, € 900 per maand.')['asking_rents']);
        $this->assertNotNull($this->factsFor('Appartement te huur in Amsterdam, 70 m², € 2.100 per maand.')['asking_rents']);
    }

    /**
     * @return array<string, mixed>
     */
    private function factsFor(string $description): array
    {
        $input = new ParsedListingInput(description: $description, price: 900, contact: null, sourceUrl: null);

        return app(ListingFactsAssembler::class)->build($input, 'Amsterdam', app(PriceAnalysisService::class)->analyze('Amsterdam', 900));
    }
}
