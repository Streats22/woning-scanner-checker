/**
 * Veiligheidspagina's van huurplatforms, getoond onder de FAQ-vraag over platforms (q14).
 * Tips in de FAQ-tekst zijn in eigen woorden samengevat en verwijzen naar deze pagina's.
 *
 * `descriptionNl` / `descriptionEn`: korte beschrijving die het platform zelf aanlevert.
 * Leeg laten zolang er niets is aangeleverd; dan wordt alleen de link getoond.
 * Neem marketingclaims (reviewscores, aantallen) alleen over als het platform ze zelf noemt,
 * en laat de tekst dan als hun beschrijving herkenbaar blijven.
 */
export type PlatformSafetyPage = {
  name: string
  url: string
  linkNl: string
  linkEn: string
  descriptionNl: string
  descriptionEn: string
}

export const platformSafetyPages: PlatformSafetyPage[] = [
  {
    name: 'Pararius',
    url: 'https://www.pararius.nl/info/voorkom-oplichting',
    linkNl: 'Pararius: voorkom oplichting',
    linkEn: 'Pararius: prevent fraud',
    descriptionNl: '',
    descriptionEn: '',
  },
  {
    name: 'Huurwoningen.nl',
    url: 'https://www.huurwoningen.nl/content/veiligheid/',
    linkNl: 'Huurwoningen.nl: veilig huren',
    linkEn: 'Huurwoningen.nl: safe renting (Dutch)',
    // Aangeleverd door Huurwoningen.nl (30-11-2026); als hun eigen omschrijving getoond.
    descriptionNl: 'Huurwoningen.nl over zichzelf: “Huurwoningen.nl bestaat sinds 2010 en toont appartementen, huizen, studio’s en kamers van makelaars en particuliere verhuurders in heel Nederland. Elke advertentie wordt drie keer per dag gecontroleerd op beschikbaarheid. Op de pagina Veilig zoeken staan tips om oplichting en nepadvertenties te herkennen en te voorkomen.”',
    descriptionEn: 'Huurwoningen.nl describes itself as follows: “Huurwoningen.nl has been around since 2010 and shows apartments, houses, studios and rooms from letting agents and private landlords across the Netherlands. Every listing is checked for availability three times a day. The Veilig zoeken (safe searching) page has tips to recognise and avoid scams and fake listings.”',
  },
]
