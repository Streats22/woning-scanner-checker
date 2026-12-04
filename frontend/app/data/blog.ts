/**
 * Blog `/blog` en `/blog/[slug]`: korte stukken over samenwerkingen met huurplatforms,
 * nieuwe trucs van oplichters en tips om veilig te zoeken.
 *
 * Nieuwe post toevoegen: zet een object bovenaan `blogPosts` (nieuwste eerst).
 * De sitemap en het blogoverzicht lezen deze lijst automatisch.
 *
 * Inhoud is opgebouwd uit blokken (geen HTML), zodat er niets via v-html op de pagina komt.
 * Schrijf claims van platforms als hun eigen woorden ("volgens Huurwoningen.nl ...") en
 * link altijd naar de bron.
 */

export const BLOG_PATH = '/blog'

export type BlogBlock =
  | { type: 'p', text: string }
  | { type: 'h2', text: string }
  | { type: 'ul', items: string[] }
  | { type: 'note', title: string, text: string }
  | { type: 'cta', text: string, to: string }

export interface BlogPostContent {
  title: string
  metaTitle: string
  metaDescription: string
  excerpt: string
  tag: string
  blocks: BlogBlock[]
}

export interface BlogSource {
  title: string
  titleEn: string
  url: string
}

export interface BlogPost {
  slug: string
  /** ISO-datum (YYYY-MM-DD) */
  published: string
  modified: string
  readingMinutes: number
  nl: BlogPostContent
  en: BlogPostContent
  sources: BlogSource[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'veilig-zoeken-met-huurplatforms',
    published: '2026-11-30',
    modified: '2026-11-30',
    readingMinutes: 4,
    nl: {
      tag: 'Huurplatforms',
      title: 'Veilig zoeken: wat huurplatforms zelf adviseren',
      metaTitle: 'Veilig een huurwoning zoeken: tips van Pararius en Huurwoningen.nl | De Huur Radar',
      metaDescription:
        'Huurplatforms als Pararius en Huurwoningen.nl hebben eigen tips tegen oplichting. We zetten op een rij wat ze zeggen en hoe je dat combineert met een check op De Huur Radar.',
      excerpt:
        'Grote huurplatforms waarschuwen zelf ook voor oplichters. We zetten hun advies naast dat van ons, zodat je weet waar je op moet letten voor je iets betaalt.',
      blocks: [
        {
          type: 'p',
          text: 'Oplichters zoeken huurders op de plekken waar huurders zoeken. Dat zijn vaak de bekende huurplatforms, maar ook Facebook-groepen, Marktplaats en WhatsApp. Platforms als Pararius en Huurwoningen.nl weten dat en hebben een eigen pagina met tips om oplichting te voorkomen. In dit stuk zetten we hun advies naast dat van De Huur Radar.',
        },
        {
          type: 'p',
          text: 'We willen het contact met huurplatforms verder uitbreiden, zodat hun advies en het onze elkaar aanvullen. Op deze blog lees je wat daaruit komt. We nemen informatie van een platform alleen over als het platform die zelf publiceert, en we linken altijd naar de bron.',
        },
        { type: 'h2', text: 'Wat Huurwoningen.nl zegt' },
        {
          type: 'p',
          text: 'Huurwoningen.nl schrijft op zijn veiligheidspagina dat het zelf geen woningen verhuurt. Het platform vraagt je daarom nooit om borg, huur of een andere betaling voor een woning. Ook vragen ze volgens die pagina nooit via een privébericht, e-mail, sms of WhatsApp om geld, je wachtwoord of je betaalgegevens.',
        },
        {
          type: 'p',
          text: 'Volgens Huurwoningen.nl bekijkt hun team advertenties van particuliere verhuurders voordat die online gaan. Ze zeggen er zelf bij dat geen enkele controle elke oplichter tegenhoudt. Dat is eerlijk, en het betekent dat je zelf ook moet blijven opletten.',
        },
        {
          type: 'note',
          title: 'Krijg je een bericht namens een platform?',
          text: 'Vraagt iemand namens een huurplatform om geld of inloggegevens, dan is dat volgens Huurwoningen.nl niet van hen. Let ook op nepaccounts op social media die de naam van een platform gebruiken. Op de site van het platform zelf staat welke kanalen echt zijn.',
        },
        { type: 'h2', text: 'Wat Pararius zegt' },
        {
          type: 'p',
          text: 'Pararius heeft een pagina over het voorkomen van oplichting en een nieuwsbericht over wat het platform zelf doet tegen fraude. De links staan onderaan dit stuk. Lees die pagina’s zelf voor de actuele stand; platforms passen hun aanpak regelmatig aan.',
        },
        { type: 'h2', text: 'Waar het advies op neerkomt' },
        {
          type: 'p',
          text: 'De tips van de platforms en die van ons wijzen dezelfde kant op. Kort samengevat:',
        },
        {
          type: 'ul',
          items: [
            'Betaal pas borg of huur na een bezichtiging en een getekend huurcontract.',
            'Gebruik geen anonieme betaalwijzen zoals Western Union of MoneyGram, en geen cryptomunten.',
            'Geef pas een kopie van je ID als je het contract tekent, en maak die kopie met de KopieID-app van de Rijksoverheid.',
            'Houd het contact op het platform waar je de advertentie vond. Wil de verhuurder snel naar WhatsApp of e-mail, wees dan extra voorzichtig.',
            'Klopt een advertentie niet, meld hem dan bij het platform. Ben je al opgelicht, meld het bij de Fraudehelpdesk en doe aangifte bij de politie.',
          ],
        },
        { type: 'h2', text: 'Waar De Huur Radar bij helpt' },
        {
          type: 'p',
          text: 'De Huur Radar is geen huurplatform. We verhuren niets en we vragen je nooit om geld. Je plakt een advertentie of link in de check, en wij kijken naar signalen die vaak bij oplichting horen: een huurprijs die ver onder het gemiddelde van de gemeente ligt, haast, betalen voor een bezichtiging, of een verhuurder die in het buitenland zit. Je krijgt een risico-indicatie en een uitleg per signaal.',
        },
        {
          type: 'p',
          text: 'Een lage score betekent niet dat een advertentie zeker te vertrouwen is. Het is een extra controle naast je eigen onderzoek en het advies van het platform.',
        },
        { type: 'cta', text: 'Check een advertentie', to: '/check' },
        { type: 'h2', text: 'Ben je een huurplatform?' },
        {
          type: 'p',
          text: 'Wil je dat wij jullie veiligheidsadvies goed weergeven, of wil je een korte beschrijving van jullie aanpak aanleveren? Meld je platform aan via het formulier. We plaatsen alleen wat jullie zelf aanleveren of publiceren, met een link naar jullie eigen pagina.',
        },
        { type: 'cta', text: 'Meld je platform aan', to: '/aanmelden-huurplatform' },
      ],
    },
    en: {
      tag: 'Rental platforms',
      title: 'Searching safely: what rental platforms advise',
      metaTitle: 'Find a rental home safely: tips from Pararius and Huurwoningen.nl | De Huur Radar',
      metaDescription:
        'Dutch rental platforms such as Pararius and Huurwoningen.nl publish their own anti-fraud tips. Here is what they say and how it fits with a check on De Huur Radar.',
      excerpt:
        'The big Dutch rental platforms warn about scammers too. We put their advice next to ours, so you know what to look for before you pay anything.',
      blocks: [
        {
          type: 'p',
          text: 'Scammers look for tenants where tenants search. That often means the well-known rental platforms, but also Facebook groups, Marktplaats and WhatsApp. Platforms such as Pararius and Huurwoningen.nl know this and have their own page with tips to avoid fraud. In this post we put their advice next to De Huur Radar’s.',
        },
        {
          type: 'p',
          text: 'We want to build more contact with rental platforms so their advice and ours support each other. You can read about it on this blog. We only use information from a platform when the platform publishes it itself, and we always link to the source.',
        },
        { type: 'h2', text: 'What Huurwoningen.nl says' },
        {
          type: 'p',
          text: 'Huurwoningen.nl writes on its safety page that it does not rent out homes itself. So the platform never asks you for a deposit, rent or any other payment for a home. According to that page, they also never ask for money, your password or payment details through a private message, email, text or WhatsApp.',
        },
        {
          type: 'p',
          text: 'According to Huurwoningen.nl, their team reviews listings from private landlords before they go online. They add that no check stops every scammer. That is honest, and it means you still need to stay alert yourself.',
        },
        {
          type: 'note',
          title: 'Got a message on behalf of a platform?',
          text: 'If someone asks for money or login details on behalf of a rental platform, Huurwoningen.nl says it is not them. Also watch out for fake social media accounts using a platform’s name. The platform’s own website lists which channels are real.',
        },
        { type: 'h2', text: 'What Pararius says' },
        {
          type: 'p',
          text: 'Pararius has a page on preventing fraud and a news item about what the platform itself does against it. The links are at the bottom of this post. Read those pages yourself for the current situation; platforms update their approach regularly.',
        },
        { type: 'h2', text: 'What the advice comes down to' },
        {
          type: 'p',
          text: 'The platforms’ tips and ours point the same way. In short:',
        },
        {
          type: 'ul',
          items: [
            'Only pay a deposit or rent after a viewing and a signed rental contract.',
            'Do not use anonymous payment methods such as Western Union or MoneyGram, or crypto.',
            'Only share a copy of your ID when you sign the contract, and make that copy with the Dutch government’s KopieID app.',
            'Keep in touch on the platform where you found the listing. If the landlord quickly wants to move to WhatsApp or email, be extra careful.',
            'If a listing seems off, report it to the platform. If you have already been scammed, report it to the Fraudehelpdesk and file a police report.',
          ],
        },
        { type: 'h2', text: 'How De Huur Radar helps' },
        {
          type: 'p',
          text: 'De Huur Radar is not a rental platform. We do not rent out anything and we never ask you for money. You paste a listing or link into the check, and we look for signals that often come with fraud: a rent far below the municipal average, pressure to act fast, paying for a viewing, or a landlord who is abroad. You get a risk indication and an explanation for each signal.',
        },
        {
          type: 'p',
          text: 'A low score does not mean a listing is certainly safe. It is an extra check next to your own research and the platform’s advice.',
        },
        { type: 'cta', text: 'Check a listing', to: '/check' },
        { type: 'h2', text: 'Are you a rental platform?' },
        {
          type: 'p',
          text: 'Want us to show your safety advice correctly, or send a short description of your approach? Register your platform with the form. We only publish what you provide or publish yourself, with a link to your own page.',
        },
        { type: 'cta', text: 'Register your platform', to: '/aanmelden-huurplatform' },
      ],
    },
    sources: [
      {
        title: 'Huurwoningen.nl: veilig huren',
        titleEn: 'Huurwoningen.nl: safe renting (Dutch)',
        url: 'https://www.huurwoningen.nl/content/veiligheid/',
      },
      {
        title: 'Pararius: voorkom oplichting',
        titleEn: 'Pararius: prevent fraud',
        url: 'https://www.pararius.nl/info/voorkom-oplichting',
      },
      {
        title: 'Pararius: wat Pararius doet om fraude te voorkomen',
        titleEn: 'Pararius: anti-fraud measures',
        url: 'https://www.pararius.nl/nieuws/wat-pararius-doet-om-fraude-te-voorkomen',
      },
      {
        title: 'Rijksoverheid: KopieID-app (veilige kopie van je identiteitsbewijs)',
        titleEn: 'Dutch government: KopieID app (safe copy of your ID)',
        url: 'https://www.rijksoverheid.nl/onderwerpen/identiteitsfraude/vraag-en-antwoord/veilige-kopie-identiteitsbewijs',
      },
      {
        title: 'Fraudehelpdesk: fraude melden of advies vragen',
        titleEn: 'Fraudehelpdesk: report fraud or get advice',
        url: 'https://www.fraudehelpdesk.nl/',
      },
      {
        title: 'Politie: internetoplichting en aangifte doen',
        titleEn: 'Dutch police: report online fraud',
        url: 'https://www.politie.nl/onderwerpen/internetoplichting.html',
      },
    ],
  },
]

export function findBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug)
}
