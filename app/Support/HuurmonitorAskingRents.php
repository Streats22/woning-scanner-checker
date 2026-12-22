<?php

namespace App\Support;

use Carbon\CarbonImmutable;

/**
 * Mediane vraagprijzen per gemeente uit de Huurwens Huurmonitor (CC BY 4.0, bronvermelding met link verplicht).
 *
 * Tijdelijke, extra informatie naast de model-huur: deze cijfers tellen niet mee in de risicoscore.
 * Verversen: data/huurwens_huurmonitor.csv vervangen door de CSV van een nieuwere editie
 * (https://huurwens.nl/huurmonitor/JJJJ-MM/data.csv). Uitzetten: HUURMONITOR_ENABLED=false.
 */
final class HuurmonitorAskingRents
{
    public const SOURCE_NAME = 'Huurwens Huurmonitor';

    /** Bij minder advertenties is een mediaan te toevallig om te tonen. */
    public const MIN_LISTINGS = 30;

    private const EDITION_URL = 'https://huurwens.nl/huurmonitor/';

    /**
     * @return array{
     *     period: string,
     *     listings: int,
     *     median_rent_eur: int,
     *     cheapest_quarter_eur: int,
     *     median_surface_m2: int,
     *     median_per_m2_eur: float,
     *     source_name: string,
     *     source_url: string
     * }|null
     */
    public static function forCity(?string $city): ?array
    {
        $edition = self::currentEdition();
        $canonical = RentBenchmarkMap::resolveCanonicalCity($city);
        $row = $canonical !== null ? (self::rows()[$canonical] ?? null) : null;
        if ($edition === null || $row === null || (int) $row['nieuw_aanbod'] < self::MIN_LISTINGS) {
            return null;
        }

        return [
            'period' => $edition['period'],
            'listings' => (int) $row['nieuw_aanbod'],
            'median_rent_eur' => (int) $row['mediaan_huur'],
            'cheapest_quarter_eur' => (int) $row['p25_huur'],
            'median_surface_m2' => (int) $row['mediaan_m2'],
            'median_per_m2_eur' => (float) $row['mediaan_huur_per_m2'],
            'source_name' => $edition['source_name'],
            'source_url' => $edition['source_url'],
        ];
    }

    /**
     * De editie die nu getoond mag worden, of null als de Huurmonitor uitstaat of verouderd is.
     *
     * @return array{period: string, source_name: string, source_url: string}|null
     */
    public static function currentEdition(): ?array
    {
        $row = array_values(self::rows())[0] ?? null;
        if (! config('listing.huurmonitor.enabled') || $row === null) {
            return null;
        }

        $expiresAt = CarbonImmutable::parse($row['periode_tot'])
            ->endOfDay()
            ->addDays((int) config('listing.huurmonitor.max_age_days'));
        if ($expiresAt->isPast()) {
            return null;
        }

        $period = substr($row['periode_van'], 0, 7);

        return [
            'period' => $period,
            'source_name' => self::SOURCE_NAME,
            'source_url' => self::EDITION_URL.$period,
        ];
    }

    /**
     * @return array<string, array<string, string>> canonieke gemeentenaam => CSV-rij
     */
    public static function rows(): array
    {
        static $rows;
        if ($rows !== null) {
            return $rows;
        }

        $rows = [];
        $lines = file(dirname(__DIR__, 2).'/data/huurwens_huurmonitor.csv', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];
        $header = str_getcsv((string) array_shift($lines), escape: '');
        foreach ($lines as $line) {
            $row = array_combine($header, str_getcsv($line, escape: ''));
            $rows[RentBenchmarkMap::resolveCanonicalCity($row['stad'])] = $row;
        }

        return $rows;
    }
}
