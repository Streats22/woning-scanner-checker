/**
 * Privacyverklaring (`/privacy`). Beschrijft wat de code nu echt doet: pas de tekst aan (en
 * PRIVACY_MODIFIED) als er een dienst bij komt of als opslag of bewaartermijnen wijzigen.
 */

export const PRIVACY_PATH = '/privacy'
export const PRIVACY_MODIFIED = '2026-12-26'
export const PRIVACY_EMAIL = 'info@streatsdesign.nl'

export interface PrivacySection {
  id: string
  title: string
  paragraphs?: string[]
  items?: string[]
}

export interface PrivacyContent {
  metaTitle: string
  metaDescription: string
  title: string
  lead: string
  updatedLabel: string
  sections: PrivacySection[]
  contactTitle: string
  contactBody: string
  cookieButton: string
}

export const privacyContent: Record<'nl' | 'en', PrivacyContent> = {
  nl: {
    metaTitle: 'Privacyverklaring | De Huur Radar',
    metaDescription: 'Welke gegevens De Huur Radar verwerkt als je een huuradvertentie controleert, waarom, met wie we ze delen en hoe je ze laat verwijderen.',
    title: 'Privacyverklaring',
    lead: 'Hier lees je welke gegevens De Huur Radar verwerkt, waarom we dat doen en hoe je ze laat verwijderen. Je hebt geen account nodig en we verkopen geen gegevens.',
    updatedLabel: 'Laatst bijgewerkt',
    sections: [
      {
        id: 'wie',
        title: 'Wie is verantwoordelijk?',
        paragraphs: ['De Huur Radar (dehuurradar.nl) is gemaakt door streatsdesign.nl. Streatsdesign.nl bepaalt welke gegevens de site verwerkt en is daarvoor verantwoordelijk.'],
      },
      {
        id: 'analyse',
        title: 'Als je een advertentie laat controleren',
        paragraphs: ['We hebben de advertentie nodig om de analyse te maken en je het rapport te laten zien. Dat is ons gerechtvaardigd belang. We slaan op:'],
        items: [
          'de tekst of link die je invult, met de gegevens die daarin staan, zoals prijs, plaats en contactgegevens van de aanbieder;',
          'de uitkomst: de score, de signalen en het rapport.',
        ],
      },
      {
        id: 'rapport',
        title: 'Wie kan een rapport zien?',
        paragraphs: ['Elk rapport heeft een eigen link. Iedereen die de link heeft, kan het rapport openen. Haal daarom je eigen naam, telefoonnummer en andere persoonlijke gegevens uit de tekst voor je op Analyseren klikt.'],
      },
      {
        id: 'ai',
        title: 'AI-toelichting (alleen als je die aanzet)',
        paragraphs: ['Zet je de AI-toelichting aan, dan sturen we de advertentietekst naar een externe AI-dienst, zoals Google Gemini. Laat je de optie uit, dan gaat de tekst niet naar een AI-dienst.'],
      },
      {
        id: 'screenshot',
        title: 'Tekst uit een screenshot',
        paragraphs: ['Je browser leest de tekst uit je screenshot. De afbeelding zelf gaat niet naar onze server. De software daarvoor laadt je browser van jsDelivr, dat daarbij je IP-adres ontvangt.'],
      },
      {
        id: 'formulier',
        title: 'Als je een huurplatform aanmeldt of ons mailt',
        paragraphs: ['Bij een aanmelding bewaren we wat je invult, waaronder je naam, functie en e-mailadres. We gebruiken dat met jouw toestemming om de aanmelding te beoordelen en contact op te nemen. Mail je ons, dan gebruiken we je bericht om te antwoorden.'],
      },
      {
        id: 'techniek',
        title: 'Technische gegevens',
        paragraphs: [
          'Onze server verwerkt je IP-adres en het tijdstip van je bezoek. Dat gebruiken we voor de beveiliging, om misbruik te beperken en om fouten op te lossen. Ook dat is ons gerechtvaardigd belang.',
          'De lettertypen komen van Google Fonts. Google ontvangt daarbij je IP-adres.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies en statistieken',
        paragraphs: [
          'Google Analytics laadt alleen als je in de cookiemelding kiest voor “Functionele opslag toestaan”. Daarmee zien we hoeveel mensen de site gebruiken en welke pagina’s ze bekijken. Kies je “Alleen noodzakelijk”, dan laadt het niet. We plaatsen geen advertentiecookies.',
          'Je cookiekeuze, taal en weergave staan in je eigen browser. Je keuze kun je altijd wijzigen met de knop onderaan deze pagina.',
        ],
      },
      {
        id: 'delen',
        title: 'Met wie delen we gegevens?',
        paragraphs: ['We gebruiken diensten voor hosting en e-mail, en de diensten van Google, jsDelivr en de AI-aanbieder die hierboven staan. Sommige van deze bedrijven verwerken gegevens ook buiten de Europese Unie. Verder delen we alleen gegevens als de wet ons daartoe verplicht.'],
      },
      {
        id: 'bewaren',
        title: 'Hoe lang bewaren we gegevens?',
        paragraphs: ['Analyses en rapporten blijven bewaard, zodat de link naar je rapport blijft werken. Ze worden nu niet automatisch verwijderd. Wil je een rapport weg hebben, mail ons dan de link. Aanmeldingen van platforms bewaren we zolang we er contact over hebben of het platform op de site staat.'],
      },
      {
        id: 'rechten',
        title: 'Jouw rechten',
        paragraphs: ['Je mag je gegevens inzien, laten verbeteren, laten verwijderen of laten overdragen. Je mag ook bezwaar maken tegen het gebruik, of je toestemming intrekken. Sta je met je gegevens in een advertentie die iemand anders heeft gecontroleerd, dan gelden deze rechten ook voor jou. We reageren binnen een maand. Kom je er met ons niet uit, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.'],
      },
    ],
    contactTitle: 'Vraag of verzoek?',
    contactBody: 'Mail ons, en stuur bij een rapport de link mee.',
    cookieButton: 'Cookiekeuze wijzigen',
  },
  en: {
    metaTitle: 'Privacy statement | De Huur Radar',
    metaDescription: 'Which data De Huur Radar processes when you check a rental listing, why, who we share it with and how to have it deleted.',
    title: 'Privacy statement',
    lead: 'This page explains which data De Huur Radar processes, why, and how to have it deleted. You do not need an account and we do not sell data.',
    updatedLabel: 'Last updated',
    sections: [
      {
        id: 'wie',
        title: 'Who is responsible?',
        paragraphs: ['De Huur Radar (dehuurradar.nl) is made by streatsdesign.nl. Streatsdesign.nl decides which data the site processes and is responsible for it.'],
      },
      {
        id: 'analyse',
        title: 'When you check a listing',
        paragraphs: ['We need the listing to run the analysis and show you the report. This is our legitimate interest. We store:'],
        items: [
          'the text or link you enter, including the details in it, such as the price, location and contact details of the advertiser;',
          'the result: the score, the signals and the report.',
        ],
      },
      {
        id: 'rapport',
        title: 'Who can see a report?',
        paragraphs: ['Every report has its own link. Anyone with the link can open the report. So remove your own name, phone number and other personal details from the text before you click Analyze.'],
      },
      {
        id: 'ai',
        title: 'AI explanation (only if you turn it on)',
        paragraphs: ['If you turn on the AI explanation, we send the listing text to an external AI service, such as Google Gemini. If you leave it off, the text is not sent to an AI service.'],
      },
      {
        id: 'screenshot',
        title: 'Text from a screenshot',
        paragraphs: ['Your browser reads the text from your screenshot. The image itself is not sent to our server. Your browser loads the software for this from jsDelivr, which receives your IP address.'],
      },
      {
        id: 'formulier',
        title: 'When you submit a rental platform or email us',
        paragraphs: ['For a submission we store what you enter, including your name, job title and email address. With your consent, we use it to review the submission and contact you. If you email us, we use your message to reply.'],
      },
      {
        id: 'techniek',
        title: 'Technical data',
        paragraphs: [
          'Our server processes your IP address and the time of your visit. We use this for security, to limit abuse and to fix errors. This is also our legitimate interest.',
          'The fonts come from Google Fonts. Google receives your IP address when they load.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and statistics',
        paragraphs: [
          'Google Analytics only loads if you choose “Allow functional storage” in the cookie notice. It shows us how many people use the site and which pages they view. If you choose “Necessary only”, it does not load. We do not place advertising cookies.',
          'Your cookie choice, language and display settings are kept in your own browser. You can change your choice at any time with the button at the bottom of this page.',
        ],
      },
      {
        id: 'delen',
        title: 'Who do we share data with?',
        paragraphs: ['We use services for hosting and email, and the services of Google, jsDelivr and the AI provider mentioned above. Some of these companies also process data outside the European Union. Beyond that, we only share data if the law requires it.'],
      },
      {
        id: 'bewaren',
        title: 'How long do we keep data?',
        paragraphs: ['We keep analyses and reports so that the link to your report keeps working. They are currently not deleted automatically. If you want a report removed, email us the link. We keep platform submissions for as long as we are in contact about them or the platform is listed on the site.'],
      },
      {
        id: 'rechten',
        title: 'Your rights',
        paragraphs: ['You can ask to see, correct, delete or transfer your data. You can also object to its use or withdraw your consent. If your details appear in a listing that someone else checked, these rights apply to you too. We respond within one month. If we cannot resolve it together, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).'],
      },
    ],
    contactTitle: 'Question or request?',
    contactBody: 'Email us, and include the link if it is about a report.',
    cookieButton: 'Change cookie choice',
  },
}
