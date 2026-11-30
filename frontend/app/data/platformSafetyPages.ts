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
    // Beschrijving volgt van Huurwoningen.nl zelf; hier invullen zodra die binnen is.
    descriptionNl: '',
    descriptionEn: '',
  },
]
