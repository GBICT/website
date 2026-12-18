// Search copy per page: the <title>, the meta description and the page FAQ.
// Kept apart from services-data so the visible page titles stay as designed.
// Titles stay under about 52 characters, because " | GBICT" is added after them.
// Dutch is informal (je/jij), no dashes, no prices and no claims we cannot back.

const seo = {
  'custom-software': {
    title: {
      en: 'Custom software development, prototype first',
      nl: 'Software op maat laten maken, eerst een prototype',
    },
    description: {
      en: 'Custom software and business applications built around how your company works. First an analysis and a clickable prototype, then we build. Source code is yours.',
      nl: 'Maatwerk software en bedrijfsapplicaties laten maken rond hoe jouw bedrijf werkt. Eerst een analyse en een klikbaar prototype, dan bouwen. De broncode is van jou.',
    },
    faqs: [
      {
        q: {
          en: 'What does custom software cost?',
          nl: 'Wat kost software op maat laten maken?',
        },
        a: {
          en: 'That depends on what the software has to do. We start with an analysis of your process and a clickable prototype. From that you get a clear scope and a fixed investment before we build, so you know where you stand.',
          nl: 'Dat hangt af van wat de software moet doen. We beginnen met een analyse van je proces en een klikbaar prototype. Daaruit volgt een heldere scope en een vaste investering voordat we bouwen, zodat je weet waar je aan toe bent.',
        },
      },
      {
        q: {
          en: 'When is custom software better than a standard package?',
          nl: 'Wanneer is maatwerk beter dan een standaardpakket?',
        },
        a: {
          en: 'When your team works around the package with spreadsheets, double entry or workarounds, or when you pay for several tools that do not talk to each other. If a standard package fits, we will tell you so.',
          nl: 'Als je team om het pakket heen werkt met Excel, dubbel invoeren of omwegen, of als je betaalt voor meerdere tools die niet met elkaar praten. Past een standaardpakket wel, dan zeggen we dat eerlijk.',
        },
      },
      {
        q: {
          en: 'Do you build apps for iPhone and Android too?',
          nl: 'Bouwen jullie ook apps voor iPhone en Android?',
        },
        a: {
          en: 'Yes. We build web applications, internal tools and mobile apps that go into the App Store and Google Play, often as one system with a single source of data.',
          nl: 'Ja. We bouwen webapplicaties, interne tools en mobiele apps voor de App Store en Google Play, vaak als één systeem met één plek voor alle gegevens.',
        },
      },
    ],
  },
  'ux-ui-web-design': {
    title: {
      en: 'UX/UI and web design for businesses',
      nl: 'UX/UI design en webdesign voor bedrijven',
    },
    description: {
      en: 'Interfaces and websites that are fast, clear and easy to find, designed around your users and tested with prototypes before anything is built.',
      nl: 'Interfaces en websites die snel, duidelijk en goed vindbaar zijn. Ontworpen rond je gebruikers en getest met prototypes voordat er iets gebouwd wordt.',
    },
    faqs: [
      {
        q: {
          en: 'Do you design and build, or only design?',
          nl: 'Ontwerpen jullie alleen, of bouwen jullie ook?',
        },
        a: {
          en: 'Both. The same team designs the interface and builds it, so what you approve in the prototype is what you get.',
          nl: 'Allebei. Hetzelfde team ontwerpt de interface en bouwt hem, dus wat je in het prototype goedkeurt is wat je krijgt.',
        },
      },
      {
        q: {
          en: 'Will my website be easy to find in Google?',
          nl: 'Is mijn website goed vindbaar in Google?',
        },
        a: {
          en: 'We build fast sites with clean structure, correct titles and descriptions, structured data and a sitemap. That is the technical base search engines need.',
          nl: 'We bouwen snelle sites met een nette opbouw, goede titels en omschrijvingen, gestructureerde gegevens en een sitemap. Dat is de technische basis die zoekmachines nodig hebben.',
        },
      },
    ],
  },
  'business-automation': {
    title: {
      en: 'Business process automation for SMEs',
      nl: 'Bedrijfsautomatisering: processen automatiseren',
    },
    description: {
      en: 'Process automation for small and medium businesses. We automate manual tasks around how you work: first a process analysis, then a working prototype, then we build.',
      nl: 'Procesautomatisering voor het mkb. Wij automatiseren handmatige taken en processen rond hoe jij werkt: eerst een procesanalyse, dan een werkend prototype, dan bouwen.',
    },
    faqs: [
      {
        q: {
          en: 'Which processes can you automate?',
          nl: 'Welke bedrijfsprocessen kun je automatiseren?',
        },
        a: {
          en: 'Anything repetitive with clear rules: typing data over, sending quotes and invoices, planning and work orders, reports, checks and reminders. During the analysis we look at where the most time goes.',
          nl: 'Alles wat steeds terugkomt en vaste regels heeft: gegevens overtypen, offertes en facturen versturen, planning en werkbonnen, rapportages, controles en herinneringen. In de analyse kijken we waar de meeste tijd heen gaat.',
        },
      },
      {
        q: {
          en: 'How do you start automating manual processes?',
          nl: 'Hoe begin je met handmatige processen automatiseren?',
        },
        a: {
          en: 'Not with software. We first walk along with your team and map the process step by step. Then you see a working prototype of the automation, and only then do we build it.',
          nl: 'Niet met software. We lopen eerst mee met je team en brengen het proces stap voor stap in kaart. Daarna zie je een werkend prototype van de automatisering, en pas dan bouwen we.',
        },
      },
      {
        q: {
          en: 'Is process automation worth it for a small business?',
          nl: 'Is procesautomatisering ook iets voor een klein bedrijf?',
        },
        a: {
          en: 'Often it is exactly where it pays off fastest, because a few people lose hours each week to the same manual work. In the analysis we show what an automation saves before you decide.',
          nl: 'Juist daar verdient het zich vaak het snelst terug, omdat een paar mensen elke week uren kwijt zijn aan hetzelfde handwerk. In de analyse laten we zien wat een automatisering oplevert voordat je beslist.',
        },
      },
    ],
  },
  'rpa-and-bots': {
    title: {
      en: 'RPA and software robots for repetitive work',
      nl: 'RPA en softwarerobots die handwerk overnemen',
    },
    description: {
      en: 'Software robots that take over repetitive computer work: retrieving data, filling in forms and moving information between systems, every action traceable.',
      nl: 'Softwarerobots die repeterend computerwerk overnemen: gegevens ophalen, formulieren invullen en informatie tussen systemen verplaatsen. Elke handeling is na te gaan.',
    },
    faqs: [
      {
        q: { en: 'What is RPA?', nl: 'Wat is RPA precies?' },
        a: {
          en: 'Robotic process automation is software that does computer work the way a person would: clicking, copying and filling in, but without breaks or typing errors.',
          nl: 'Robotic process automation is software die computerwerk doet zoals een mens dat zou doen: klikken, kopiëren en invullen, maar zonder pauzes en zonder tikfouten.',
        },
      },
      {
        q: {
          en: 'When do you use RPA instead of a connection?',
          nl: 'Wanneer kies je RPA in plaats van een koppeling?',
        },
        a: {
          en: 'When a system has no usable interface to connect to. If a proper connection is possible we prefer that, because it is more robust.',
          nl: 'Als een systeem geen bruikbare koppeling (API) heeft. Kan er wel een echte koppeling gemaakt worden, dan kiezen we die, omdat die steviger is.',
        },
      },
    ],
  },
  'crm-and-business-systems': {
    title: {
      en: 'Custom CRM and business systems',
      nl: 'CRM op maat laten maken voor je bedrijf',
    },
    description: {
      en: 'A custom CRM and business system built around your sales, planning and customer process. One place for every customer, connected to the tools you already use.',
      nl: 'Een CRM en bedrijfssysteem op maat, gebouwd rond jouw verkoop, planning en klantproces. Eén plek voor elke klant, gekoppeld aan de pakketten die je al gebruikt.',
    },
    faqs: [
      {
        q: {
          en: 'Why a custom CRM instead of a standard one?',
          nl: 'Waarom een CRM op maat en geen standaard CRM?',
        },
        a: {
          en: 'A standard CRM makes you follow its way of working, and you pay per user for features you do not use. A custom CRM follows your process and grows with your team.',
          nl: 'Een standaard CRM laat je werken op zijn manier, en je betaalt per gebruiker voor functies die je niet gebruikt. Een CRM op maat volgt jouw proces en groeit mee met je team.',
        },
      },
      {
        q: {
          en: 'Can the CRM connect to our accounting software?',
          nl: 'Kan het CRM koppelen met ons boekhoudpakket?',
        },
        a: {
          en: 'Usually yes. Packages such as Exact Online, Moneybird and AFAS offer connections, so customers, quotes and invoices only need to be entered once.',
          nl: 'Meestal wel. Pakketten als Exact Online, Moneybird en AFAS bieden koppelingen aan, zodat klanten, offertes en facturen maar één keer ingevoerd hoeven te worden.',
        },
      },
    ],
  },
  'ai-assistants': {
    title: {
      en: 'AI for businesses: a custom AI assistant',
      nl: 'AI voor bedrijven: een AI-assistent op maat',
    },
    description: {
      en: 'A custom AI assistant for your business that answers from your own documents and data. Your information stays in your own environment, GDPR compliant.',
      nl: 'Een AI-assistent op maat voor je bedrijf, die antwoord geeft uit je eigen documenten en gegevens. Je informatie blijft in je eigen omgeving, volgens de AVG.',
    },
    faqs: [
      {
        q: { en: 'How can an SME use AI?', nl: 'Hoe zet je AI in als mkb-bedrijf?' },
        a: {
          en: 'Start where your team searches and types the most: answering questions, finding information in documents, drafting quotes and summarising. We look at that first, then build the assistant around it.',
          nl: 'Begin waar je team het meest zoekt en typt: vragen beantwoorden, informatie vinden in documenten, offertes opstellen en samenvatten. Daar kijken we eerst naar, en daar bouwen we de assistent omheen.',
        },
      },
      {
        q: {
          en: 'Is our data safe with an AI assistant?',
          nl: 'Is onze data veilig bij een AI-assistent?',
        },
        a: {
          en: 'Yes. The assistant works within your own environment and your business data is not used to train public models.',
          nl: 'Ja. De assistent werkt binnen je eigen omgeving en je bedrijfsgegevens worden niet gebruikt om openbare modellen te trainen.',
        },
      },
    ],
  },
  'ai-scan-en-roadmap': {
    title: {
      en: 'AI scan and roadmap for your business',
      nl: 'AI-scan en roadmap voor je bedrijf',
    },
    description: {
      en: 'A short, fixed price scan of your processes that shows where AI earns money in your business, what each step costs and returns, and in which order to do it.',
      nl: 'Een kort traject met vaste prijs dat je processen langsgaat en laat zien waar AI in jouw bedrijf geld oplevert, wat elke stap kost en oplevert, en in welke volgorde.',
    },
    faqs: [
      {
        q: { en: 'What do I get from an AI scan?', nl: 'Wat krijg ik uit een AI-scan?' },
        a: {
          en: 'A roadmap: every place in your work where AI pays off, with what it costs to build, what it saves per month and how long before it has paid for itself, sorted by the strongest return. Plus the places where the answer is no, and why.',
          nl: 'Een roadmap: elke plek in je werk waar AI zich terugverdient, met wat het kost om te bouwen, wat het per maand bespaart en hoe lang het duurt voor het eruit is, gesorteerd op wat het snelst oplevert. Plus de plekken waar het antwoord nee is, en waarom.',
        },
      },
      {
        q: { en: 'How long does an AI scan take?', nl: 'Hoe lang duurt een AI-scan?' },
        a: {
          en: 'A few weeks, with a fixed end date agreed up front. Most of your time goes into the sessions with the people who do the work, which is where the numbers come from.',
          nl: 'Een paar weken, met een einddatum die vooraf vastligt. De meeste tijd van jouw kant gaat in de sessies met de mensen die het werk doen, want daar komen de cijfers vandaan.',
        },
      },
      {
        q: {
          en: 'Do I have to build it with you afterwards?',
          nl: 'Moet ik het daarna bij jullie laten bouwen?',
        },
        a: {
          en: 'No. The result is yours and you can take it to any supplier, or carry it out yourself. If you want us to build the first step we already know your business, but that is never a condition of the scan.',
          nl: 'Nee. Het resultaat is van jou en je kunt ermee naar elke leverancier, of het zelf uitvoeren. Wil je dat wij de eerste stap bouwen, dan kennen we je bedrijf al, maar dat is nooit een voorwaarde van de scan.',
        },
      },
      {
        q: {
          en: 'Is my business big enough for this?',
          nl: 'Is mijn bedrijf hier groot genoeg voor?',
        },
        a: {
          en: 'If the same work comes back every week and it costs people hours, there is something to measure. That is true from about ten people upwards, and it does not depend on the sector.',
          nl: 'Als hetzelfde werk elke week terugkomt en mensen daar uren aan kwijt zijn, valt er iets te meten. Dat geldt vanaf ongeveer tien man, en het hangt niet van de sector af.',
        },
      },
    ],
  },
  'ai-agents-op-maat': {
    title: {
      en: 'Custom AI agents for your business',
      nl: 'AI-agents op maat voor je bedrijf',
    },
    description: {
      en: 'AI agents that pick up one job from start to finish in your own systems: reading what comes in, deciding what happens, doing it, and handing over to a colleague where it matters.',
      nl: 'AI-agents die in je eigen systemen één taak van begin tot eind oppakken: lezen wat binnenkomt, bepalen wat er gebeurt, het uitvoeren, en doorgeven aan een collega waar dat telt.',
    },
    faqs: [
      {
        q: {
          en: 'What is the difference between an AI agent and a chatbot?',
          nl: 'Wat is het verschil tussen een AI-agent en een chatbot?',
        },
        a: {
          en: 'A chatbot answers a question. An agent carries out a task: it reads the mail or the order, looks things up in your systems, decides what should happen and does it. You see the result in your own systems, not only in a chat window.',
          nl: 'Een chatbot beantwoordt een vraag. Een agent voert een taak uit: hij leest de mail of de bestelling, zoekt dingen op in je systemen, bepaalt wat er moet gebeuren en doet het. Je ziet het resultaat in je eigen systemen, niet alleen in een chatvenster.',
        },
      },
      {
        q: {
          en: 'Which work is worth giving to an agent?',
          nl: 'Welk werk is het waard om aan een agent te geven?',
        },
        a: {
          en: 'The heavy, recurring work of the office: customer service and the service desk, order intake and planning, checking finished work and preparing invoices, and finding the right contract or agreement. In any sector, from webshops and hospitality to construction, care and logistics.',
          nl: 'Het zware, terugkerende werk van kantoor: klantenservice en servicedesk, orderintake en planning, afgerond werk controleren en facturen klaarzetten, en het juiste contract of de juiste afspraak erbij zoeken. In elke branche, van webshops en horeca tot bouw, zorg en logistiek.',
        },
      },
      {
        q: {
          en: 'Can the agent do something I did not agree to?',
          nl: 'Kan de agent iets doen waar ik niet mee akkoord ben?',
        },
        a: {
          en: 'No. You set per task what it may decide on its own, what it must put in front of someone first and where it has to stop and ask. Every step is logged, so you can check any decision afterwards and see why it went that way.',
          nl: 'Nee. Jij bepaalt per taak wat hij zelf mag beslissen, wat hij eerst aan iemand moet voorleggen en waar hij moet stoppen en navragen. Elke stap wordt vastgelegd, zodat je achteraf elke beslissing kunt nakijken en ziet waarom het zo gegaan is.',
        },
      },
      {
        q: {
          en: 'Does my data go to an outside party?',
          nl: 'Gaan mijn gegevens naar een partij buiten de deur?',
        },
        a: {
          en: 'The agent runs in your own environment, on your own data, and what it builds up stays yours. We agree up front which data it may reach and what leaves your systems, and we write that down before anything is built.',
          nl: 'De agent draait in je eigen omgeving, op je eigen gegevens, en wat hij opbouwt blijft van jou. We spreken vooraf af bij welke gegevens hij mag en wat je systemen verlaat, en dat leggen we vast voordat er iets gebouwd wordt.',
        },
      },
      {
        q: {
          en: 'How do I know it actually saves anything?',
          nl: 'Hoe weet ik dat het echt iets bespaart?',
        },
        a: {
          en: 'We measure the job before the agent exists and again in the first weeks after it runs: how many go through without anybody touching them, how much time the rest still takes, and what goes wrong. Those numbers decide whether we tune it, extend it or stop.',
          nl: 'We meten de taak voordat de agent bestaat en opnieuw in de eerste weken dat hij draait: hoeveel er doorheen gaan zonder dat iemand eraan komt, hoeveel tijd de rest nog kost, en wat er misgaat. Die cijfers bepalen of we bijstellen, uitbreiden of stoppen.',
        },
      },
    ],
  },
  'modernising-systems': {
    title: {
      en: 'Modernising outdated software',
      nl: 'Verouderde software moderniseren of vervangen',
    },
    description: {
      en: 'Outdated software that is slow, unstable or impossible to change? We modernise it step by step and keep the business logic you built up over the years.',
      nl: 'Verouderde software die traag, instabiel of niet meer aan te passen is? Wij moderniseren hem stap voor stap en houden de bedrijfslogica die je in jaren opbouwde.',
    },
    faqs: [
      {
        q: {
          en: 'Do we have to stop working during the switch?',
          nl: 'Moeten we stoppen met werken tijdens de overstap?',
        },
        a: {
          en: 'No. We modernise in steps, so the old system keeps running until the new part has proven itself.',
          nl: 'Nee. We moderniseren in stappen, zodat het oude systeem blijft draaien tot het nieuwe deel zich bewezen heeft.',
        },
      },
      {
        q: { en: 'Modernise or replace?', nl: 'Moderniseren of helemaal vervangen?' },
        a: {
          en: 'That follows from the analysis. Sometimes rebuilding is wiser, often keeping the core and improving around it is faster and cheaper. You get the reasoning with it.',
          nl: 'Dat volgt uit de analyse. Soms is opnieuw bouwen verstandiger, vaak is de kern behouden en eromheen verbeteren sneller en goedkoper. Je krijgt de onderbouwing erbij.',
        },
      },
    ],
  },
  'system-integration': {
    title: {
      en: 'System integration between your software',
      nl: 'Koppelingen laten maken tussen je systemen',
    },
    description: {
      en: 'We connect your software, such as your CRM, planning, webshop and accounting, so data is entered once and is correct everywhere. No more copy and paste.',
      nl: 'Wij koppelen je software, zoals CRM, planning, webshop en boekhouding, zodat gegevens één keer worden ingevoerd en overal kloppen. Geen overtypen meer.',
    },
    faqs: [
      {
        q: {
          en: 'Which systems can you connect?',
          nl: 'Welke systemen kunnen jullie koppelen?',
        },
        a: {
          en: 'Most software that offers an API, such as Exact Online, AFAS, Moneybird, Shopify and planning tools. Without an API we look at alternatives such as exports or software robots.',
          nl: 'De meeste software met een API, zoals Exact Online, AFAS, Moneybird, Shopify en planningspakketten. Zonder API kijken we naar alternatieven zoals exports of softwarerobots.',
        },
      },
      {
        q: {
          en: 'What if a connection breaks?',
          nl: 'Wat als een koppeling stopt met werken?',
        },
        a: {
          en: 'We build monitoring into every connection, so a failure is noticed and fixed, not discovered weeks later. With a maintenance plan we keep an eye on it.',
          nl: 'We bouwen bewaking in elke koppeling, zodat een storing wordt opgemerkt en opgelost en niet weken later ontdekt. Met een onderhoudsplan houden wij hem in de gaten.',
        },
      },
    ],
  },
  'business-advisory': {
    title: {
      en: 'Business advice on processes and systems',
      nl: 'Bedrijfsadvies: knelpunten in je processen oplossen',
    },
    description: {
      en: 'Independent advice on your processes and systems. We show where time and money leak away and give you a concrete plan, also when the answer is not new software.',
      nl: 'Onafhankelijk advies over je processen en systemen. We laten zien waar tijd en geld weglekken en geven je een concreet plan, ook als het antwoord geen nieuwe software is.',
    },
    faqs: [],
  },
};

const L = locale => (locale === 'en' ? 'en' : 'nl');

export function getSeo(slug, locale) {
  const entry = seo[slug];
  if (!entry) return null;
  const l = L(locale);
  return {
    title: entry.title[l],
    description: entry.description[l],
    faqs: entry.faqs.map(faq => ({ question: faq.q[l], answer: faq.a[l] })),
  };
}

// FAQPage structured data that matches the questions shown on the page.
export function faqSchema(faqs) {
  if (!faqs?.length) return [];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
