/**
 * Blog `/blog` en `/blog/[slug]`: korte stukken over samenwerkingen met huurplatforms,
 * nieuwe trucs van oplichters en tips om veilig te zoeken.
 *
 * Nieuwe post toevoegen: zet een object bovenaan `blogPosts` (nieuwste eerst).
 * De sitemap en het blogoverzicht lezen deze lijst automatisch.
 *
 * Inhoud is opgebouwd uit blokken (geen HTML), zodat er niets via v-html op de pagina komt.
 * Schrijf claims van platforms als hun eigen woorden ("volgens Huurwoningen.nl ...") en
 * link altijd naar de bron. Elke post heeft minstens één bron, en elk cijfer krijgt een `cite`.
 */

export const BLOG_PATH = '/blog'

/**
 * Bronverwijzing: nummers (vanaf 1) in `sources` van dezelfde post. Op de pagina wordt dat [1], [2]
 * met een link naar de bronnenlijst. Elk cijfer of citaat van een ander krijgt een `cite`.
 */
export type Cite = number[]

export type BlogBlock =
  | { type: 'p', text: string, cite?: Cite }
  | { type: 'h2', text: string }
  | { type: 'ul', items: string[], cite?: (Cite | undefined)[] }
  | { type: 'note', title: string, text: string, cite?: Cite }
  /** Knop. Op desktop staat hij met `lead` in de zijkolom, op mobiel in de tekst. */
  | { type: 'cta', text: string, to: string, lead?: string }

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
    slug: 'huurmarkt-december-2026',
    published: '2026-12-11',
    modified: '2026-12-11',
    readingMinutes: 5,
    nl: {
      tag: 'Huurmarkt',
      title: 'Huurmarkt in december: dit verandert er in 2027',
      metaTitle: 'Huurgrenzen 2027, nieuw puntenstelsel en terugblik op 2026 | De Huur Radar',
      metaDescription:
        'Per 1 januari 2027 gaan de huurgrenzen omhoog en verandert het puntenstelsel. Plus een terugblik op 2026: hogere huren, minder aanbod en nieuwe trucs van oplichters.',
      excerpt:
        'Per 1 januari gaan de huurgrenzen omhoog en verandert het puntenstelsel. We zetten het nieuws van de afgelopen weken op een rij en kijken terug op 2026.',
      blocks: [
        {
          type: 'p',
          text: 'Begin december was er weinig nieuws over de huurmarkt. Op 1 januari 2027 verandert er wel het een en ander: de huurgrenzen gaan omhoog en het puntenstelsel wordt aangepast. Onderaan kijken we terug op 2026.',
        },
        { type: 'h2', text: 'De huurgrenzen gaan omhoog' },
        {
          type: 'p',
          cite: [1],
          text: 'Vanaf 1 januari 2027 ligt de grens voor sociale huur op €959,71 per maand. Dat bedrag hoort bij 143 punten in het woningwaarderingsstelsel, het puntenstelsel. In 2026 was de grens €932,93. De bovengrens voor gereguleerde middenhuur, bij 186 punten, gaat van €1.228,07 naar €1.263,32.',
        },
        {
          type: 'p',
          cite: [1],
          text: 'Heeft een woning 186 punten of minder, dan mag de verhuurder niet meer vragen dan de maximale huur die bij dat aantal punten hoort. Pas daarboven begint de vrije sector.',
        },
        {
          type: 'p',
          cite: [1, 6],
          text: 'Hoeveel de huur in de vrije sector in 2027 maximaal omhoog mag, is nog niet bekend. Volgens Homefinance wordt dat halverwege december duidelijk. Het maximum is het laagste van twee cijfers: de inflatie plus 1 procentpunt, of de cao-loonstijging plus 1 procentpunt. Tot die tijd geldt het maximum van 2026: 4,4%.',
        },
        { type: 'h2', text: 'Het puntenstelsel verandert' },
        {
          type: 'p',
          cite: [2],
          text: 'Ook het puntenstelsel zelf wordt op 1 januari 2027 aangepast. Het besluit staat in het Staatsblad (2026, 267). Er verandert het volgende:',
        },
        {
          type: 'ul',
          cite: [[3], [3], [2, 3], [2]],
          items: [
            'Woningen zonder balkon, tuin of andere buitenruimte krijgen daarvoor geen minpunten meer.',
            'Voor een deel van de woningen waarbij de punten voor de WOZ-waarde aan een maximum vastzitten, komt een aparte prijsopslag.',
            'Kleine rijksmonumenten krijgen in sommige gevallen meer punten.',
            'De Huurcommissie mag kostendekkende leges gaan vragen. Hoe hoog die worden, bepaalt de minister later in een aparte regeling.',
          ],
        },
        {
          type: 'p',
          cite: [9],
          text: 'Twijfel je of je huur past bij het aantal punten van je woning? Met de huurprijscheck van de Huurcommissie reken je dat zelf na.',
        },
        { type: 'h2', text: 'Minder middenhuurwoningen verhuurd' },
        {
          type: 'p',
          cite: [4],
          text: 'In het derde kwartaal van 2026 werden ruim 16% minder middenhuurwoningen verhuurd dan een jaar eerder. Dat blijkt uit cijfers van makelaarsverenigingen NVM en VGM NL, waar Hart van Nederland over schreef. De belangrijkste reden: eigenaren verkopen hun huurwoningen of halen ze uit de verhuur. Andere woningen worden na een verbouwing in de duurdere vrije sector aangeboden.',
        },
        { type: 'h2', text: 'Terugblik: zo was 2026' },
        {
          type: 'p',
          cite: [5],
          text: 'Volgens Pararius betaalde een nieuwe huurder in de vrije sector in het derde kwartaal gemiddeld €1.914 per maand. Dat is 2,4% meer dan een jaar eerder. Per vierkante meter ging de prijs met 4,4% omhoog, naar €20,92.',
        },
        {
          type: 'p',
          cite: [5],
          text: 'Er kwamen in dat kwartaal via Pararius 13.517 huurwoningen op de markt, 12,9% minder dan een jaar eerder. In het goedkoopste deel van de vrije sector, tussen €1.228 en €1.500 per maand, werden 23% minder woningen verhuurd. In het segment tussen €1.500 en €2.000 werden er juist meer verhuurd.',
        },
        {
          type: 'p',
          cite: [6],
          text: 'Voor zittende huurders gold in 2026 een maximale huurverhoging van 4,1% in de sociale huur, 6,1% in de middenhuur en 4,4% in de vrije sector.',
        },
        { type: 'h2', text: 'Huurfraude: nieuwe trucs' },
        {
          type: 'p',
          text: 'Officiële cijfers over huurfraude in heel 2026 zijn er nog niet. Twee trucs kwamen dit jaar vaak in het nieuws.',
        },
        {
          type: 'ul',
          cite: [[7], [8]],
          items: [
            'Oplichting na een echte bezichtiging. De oplichter huurt of leent een woning voor een paar dagen, laat je die bekijken en vraagt meteen een contract te tekenen en borg te betalen. De Fraudehelpdesk waarschuwt hiervoor. Ook na een bezichtiging kun je dus nog opgelicht worden.',
            'Nepkamers op TikTok. De Fraudehelpdesk kreeg in de eerste helft van 2026 175 meldingen over nepadvertenties voor studentenkamers op TikTok, tegen 21 in het halfjaar daarvoor. Vaak gebruiken de oplichters foto’s van Pararius en vragen ze geld voor een bezichtiging.',
          ],
        },
        {
          type: 'note',
          title: 'Twijfel je over een advertentie?',
          cite: [7],
          text: 'Betaal niets voor je de verhuurder hebt gecheckt en een getekend contract hebt. Vraagt iemand geld voor een bezichtiging of een reservering, stop dan. Voor je tekent, kun je in het Kadaster nakijken wie de eigenaar van de woning is.',
        },
        {
          type: 'p',
          text: 'Plak een advertentie of link in de check van De Huur Radar. We vergelijken de huur met het gemiddelde in de gemeente en zoeken naar signalen die vaak bij oplichting horen. Een lage score betekent niet dat een advertentie zeker te vertrouwen is. Het blijft een extra controle naast je eigen onderzoek.',
        },
        { type: 'cta', text: 'Check een advertentie', to: '/check' },
        {
          type: 'cta',
          lead: 'In onze gids over oplichting herkennen staan meer signalen en tips.',
          text: 'Oplichting herkennen',
          to: '/oplichting-woning-herkennen',
        },
      ],
    },
    en: {
      tag: 'Rental market',
      title: 'The rental market in December: what changes in 2027',
      metaTitle: 'Dutch rent limits 2027, new points system and 2026 review | De Huur Radar',
      metaDescription:
        'On 1 January 2027 the Dutch rent limits go up and the points system changes. Plus a look back at 2026: higher rents, fewer homes and new scam tricks.',
      excerpt:
        'On 1 January the rent limits go up and the points system changes. We sum up the news of the past weeks and look back at 2026.',
      blocks: [
        {
          type: 'p',
          text: 'There was little rental news in early December. On 1 January 2027 a few things do change: the rent limits go up and the points system is adjusted. At the end we look back at 2026.',
        },
        { type: 'h2', text: 'Rent limits go up' },
        {
          type: 'p',
          cite: [1],
          text: 'From 1 January 2027 the limit for social housing is €959.71 per month. That amount belongs to 143 points in the home valuation system (WWS), the points system. In 2026 the limit was €932.93. The upper limit for regulated mid-rent, at 186 points, goes from €1,228.07 to €1,263.32.',
        },
        {
          type: 'p',
          cite: [1],
          text: 'If a home has 186 points or fewer, the landlord may not charge more than the maximum rent for that number of points. The free sector only starts above that.',
        },
        {
          type: 'p',
          cite: [1, 6],
          text: 'The maximum rent increase for the free sector in 2027 is not known yet. According to Homefinance it will be announced in mid-December. The maximum is the lower of two numbers: inflation plus 1 percentage point, or collective wage growth plus 1 percentage point. Until then the 2026 maximum of 4.4% applies.',
        },
        { type: 'h2', text: 'The points system changes' },
        {
          type: 'p',
          cite: [2],
          text: 'The points system itself also changes on 1 January 2027. The decree was published in the Staatsblad (2026, 267). This is what changes:',
        },
        {
          type: 'ul',
          cite: [[3], [3], [2, 3], [2]],
          items: [
            'Homes without a balcony, garden or other outdoor space no longer get minus points for it.',
            'Some homes whose points for the WOZ value are capped get a separate price surcharge.',
            'Small listed monuments get more points in some cases.',
            'The Huurcommissie (rent tribunal) may start charging cost-covering fees. The minister will set the amounts later in a separate regulation.',
          ],
        },
        {
          type: 'p',
          cite: [9],
          text: 'Not sure whether your rent matches the points of your home? You can work it out yourself with the Huurcommissie’s rent check.',
        },
        { type: 'h2', text: 'Fewer mid-rent homes let' },
        {
          type: 'p',
          cite: [4],
          text: 'In the third quarter of 2026, just over 16% fewer mid-rent homes were let than a year earlier. That is according to figures from the estate agent associations NVM and VGM NL, reported by Hart van Nederland. The main reason: owners sell their rental homes or take them off the rental market. Other homes are renovated and then offered in the more expensive free sector.',
        },
        { type: 'h2', text: 'Looking back: 2026' },
        {
          type: 'p',
          cite: [5],
          text: 'According to Pararius, a new tenant in the free sector paid an average of €1,914 per month in the third quarter, 2.4% more than a year before. Per square metre the price rose 4.4%, to €20.92.',
        },
        {
          type: 'p',
          cite: [5],
          text: 'In that quarter, 13,517 rental homes came on the market through Pararius, 12.9% fewer than a year earlier. In the cheapest part of the free sector, between €1,228 and €1,500 per month, 23% fewer homes were let. In the €1,500 to €2,000 segment, more homes were let.',
        },
        {
          type: 'p',
          cite: [6],
          text: 'For sitting tenants, the maximum rent increase in 2026 was 4.1% for social housing, 6.1% for mid-rent and 4.4% for the free sector.',
        },
        { type: 'h2', text: 'Rental fraud: new tricks' },
        {
          type: 'p',
          text: 'There are no official figures on rental fraud for all of 2026 yet. Two tricks were often in the news this year.',
        },
        {
          type: 'ul',
          cite: [[7], [8]],
          items: [
            'Fraud after a real viewing. The scammer rents or borrows a home for a few days, shows it to you and asks you to sign a contract and pay a deposit straight away. The Fraudehelpdesk warns about this. So you can still be scammed after a viewing.',
            'Fake rooms on TikTok. The Fraudehelpdesk received 175 reports about fake student room listings on TikTok in the first half of 2026, up from 21 in the six months before. The scammers often use photos from Pararius and ask for money for a viewing.',
          ],
        },
        {
          type: 'note',
          title: 'Unsure about a listing?',
          cite: [7],
          text: 'Do not pay anything before you have checked the landlord and have a signed contract. If someone asks for money for a viewing or a reservation, stop. Before you sign, you can look up the owner of the home in the Kadaster (land registry).',
        },
        {
          type: 'p',
          text: 'Paste a listing or link into the De Huur Radar check. We compare the rent with the municipal average and look for signals that often come with fraud. A low score does not mean a listing is certainly safe. It is an extra check next to your own research.',
        },
        { type: 'cta', text: 'Check a listing', to: '/check' },
        {
          type: 'cta',
          lead: 'Our guide to spotting rental fraud has more signals and tips.',
          text: 'Spot rental fraud',
          to: '/oplichting-woning-herkennen',
        },
      ],
    },
    sources: [
      {
        title: 'Homefinance: huurgrenzen en huurverhoging 2027 (26 november 2026)',
        titleEn: 'Homefinance: rent limits and rent increase 2027 (Dutch)',
        url: 'https://www.homefinance.nl/nieuws-blog/2026/deze-huurders-krijgen-in-december-bericht-over-hun-huur-voor-volgend-jaar-301972/',
      },
      {
        title: 'NJB: Besluit woningwaardering huur, Stb. 2026, 267',
        titleEn: 'NJB: decree on home valuation, Stb. 2026, 267 (Dutch)',
        url: 'https://www.njb.nl/wetgeving/staatsbladen/woningwaardering-huur/',
      },
      {
        title: 'De Belegger: huurregels 2027 (3 december 2026)',
        titleEn: 'De Belegger: rental rules 2027 (Dutch)',
        url: 'https://www.debelegger.nl/post/sociale-huur-2027-huurregels-particuliere-vastgoedbelegger',
      },
      {
        title: 'Hart van Nederland: aanbod middenhuur neemt verder af (16 november 2026)',
        titleEn: 'Hart van Nederland: mid-rent supply keeps falling (Dutch)',
        url: 'https://www.hartvannederland.nl/economie/wonen/artikelen/steeds-meer-huurders-lopen-vast-aanbod-neemt-verder-af',
      },
      {
        title: 'Pararius: huurmonitor derde kwartaal 2026',
        titleEn: 'Pararius: rent monitor Q3 2026',
        url: 'https://www.pararius.com/news/most-expensive-rental-homes-now-sold-most-often',
      },
      {
        title: 'Rijksoverheid: maximale huurverhoging 2026',
        titleEn: 'Dutch government: maximum rent increase 2026 (Dutch)',
        url: 'https://www.rijksoverheid.nl/actueel/nieuws/2025/12/15/maximale-huurverhoging-2026-in-sociale-sector-41-middenhuur-61-en-vrije-sector-44',
      },
      {
        title: 'Fraudehelpdesk: een dak boven je hoofd of van je centen beroofd?',
        titleEn: 'Fraudehelpdesk: rental fraud campaign (Dutch)',
        url: 'https://www.fraudehelpdesk.nl/campagnes/een-dak-boven-je-hoofd-of-van-je-centen-beroofd/',
      },
      {
        title: 'NL Times: nepadvertenties op TikTok en meldingen bij de Fraudehelpdesk',
        titleEn: 'NL Times: fake TikTok housing ads drive fraud reports',
        url: 'https://nltimes.nl/2026/08/10/fake-tiktok-housing-ads-drive-fraud-reports-700',
      },
      {
        title: 'Huurcommissie: huurprijscheck',
        titleEn: 'Huurcommissie: rent check (Dutch)',
        url: 'https://www.huurcommissie.nl/support/huurprijscheck/huurprijscheck-zelfstandige-woonruimte',
      },
    ],
  },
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
          cite: [1],
          text: 'Huurwoningen.nl schrijft op zijn veiligheidspagina dat het zelf geen woningen verhuurt. Het platform vraagt je daarom nooit om borg, huur of een andere betaling voor een woning. Ook vragen ze volgens die pagina nooit via een privébericht, e-mail, sms of WhatsApp om geld, je wachtwoord of je betaalgegevens.',
        },
        {
          type: 'p',
          cite: [1],
          text: 'Volgens Huurwoningen.nl bekijkt hun team advertenties van particuliere verhuurders voordat die online gaan. Ze zeggen er zelf bij dat geen enkele controle elke oplichter tegenhoudt. Dat is eerlijk, en het betekent dat je zelf ook moet blijven opletten.',
        },
        {
          type: 'note',
          title: 'Krijg je een bericht namens een platform?',
          cite: [1],
          text: 'Vraagt iemand namens een huurplatform om geld of inloggegevens, dan is dat volgens Huurwoningen.nl niet van hen. Let ook op nepaccounts op social media die de naam van een platform gebruiken. Op de site van het platform zelf staat welke kanalen echt zijn.',
        },
        { type: 'h2', text: 'Wat Pararius zegt' },
        {
          type: 'p',
          cite: [2, 3],
          text: 'Pararius heeft een pagina over het voorkomen van oplichting en een nieuwsbericht over wat het platform zelf doet tegen fraude. De links staan onderaan dit stuk. Lees die pagina’s zelf voor de actuele stand; platforms passen hun aanpak regelmatig aan.',
        },
        { type: 'h2', text: 'Waar het advies op neerkomt' },
        {
          type: 'p',
          text: 'De tips van de platforms en die van ons wijzen dezelfde kant op. Kort samengevat:',
        },
        {
          type: 'ul',
          cite: [[1, 2], [1], [1, 4], [2], [1, 5, 6]],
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
          cite: [1],
          text: 'Huurwoningen.nl writes on its safety page that it does not rent out homes itself. So the platform never asks you for a deposit, rent or any other payment for a home. According to that page, they also never ask for money, your password or payment details through a private message, email, text or WhatsApp.',
        },
        {
          type: 'p',
          cite: [1],
          text: 'According to Huurwoningen.nl, their team reviews listings from private landlords before they go online. They add that no check stops every scammer. That is honest, and it means you still need to stay alert yourself.',
        },
        {
          type: 'note',
          title: 'Got a message on behalf of a platform?',
          cite: [1],
          text: 'If someone asks for money or login details on behalf of a rental platform, Huurwoningen.nl says it is not them. Also watch out for fake social media accounts using a platform’s name. The platform’s own website lists which channels are real.',
        },
        { type: 'h2', text: 'What Pararius says' },
        {
          type: 'p',
          cite: [2, 3],
          text: 'Pararius has a page on preventing fraud and a news item about what the platform itself does against it. The links are at the bottom of this post. Read those pages yourself for the current situation; platforms update their approach regularly.',
        },
        { type: 'h2', text: 'What the advice comes down to' },
        {
          type: 'p',
          text: 'The platforms’ tips and ours point the same way. In short:',
        },
        {
          type: 'ul',
          cite: [[1, 2], [1], [1, 4], [2], [1, 5, 6]],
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

if (import.meta.dev) {
  for (const post of blogPosts) {
    if (!post.sources.length)
      console.warn(`[blog] ${post.slug} heeft geen bronnen`)
    for (const lang of ['nl', 'en'] as const) {
      for (const b of post[lang].blocks) {
        const nums = b.type === 'ul' ? (b.cite ?? []).flat() : 'cite' in b ? (b.cite ?? []) : []
        for (const n of nums) {
          if (!n || n < 1 || n > post.sources.length)
            console.warn(`[blog] ${post.slug} (${lang}) verwijst naar bron ${n}, die bestaat niet`)
        }
      }
    }
  }
}

export function findBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug)
}
