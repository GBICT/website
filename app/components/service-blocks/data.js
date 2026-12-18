// Per service: two figures, a label for each point of the service, and three
// groups of chips. The figures describe how we work. They are not results
// measured at a customer.
// stats: [number, suffix, unit, sentence, chips]
// groups: [label, chips]
export const blocks = {
  'custom-software': {
    nl: {
      stats: [
        [12, '', 'weken', 'van het eerste gesprek tot een werkende versie die je team gebruikt.', ['Analyse', 'Prototype', 'Bouw', 'Oplevering']],
        [100, '%', 'van jou', 'De broncode, de data en het eigendom liggen bij jou, niet bij ons.', ['Broncode', 'Data', 'Eigendom']],
      ],
      labels: ['Op maat', 'Eerst een prototype', 'Van jou', 'Na de lancering'],
      groups: [
        ['Wat we bouwen', ['Apps voor iOS en Android', 'Webapplicaties', 'Klantportalen', 'Interne systemen']],
        ['Hoe het loopt', ['Analyse', 'Klikbaar prototype', 'Korte bouwstappen', 'Oplevering']],
        ['Daarna', ['Onderhoud', 'Monitoring', 'Nieuwe functies', 'Vast aanspreekpunt']],
      ],
    },
    en: {
      stats: [
        [12, '', 'weeks', 'from the first conversation to a working version your team uses.', ['Analysis', 'Prototype', 'Build', 'Delivery']],
        [100, '%', 'yours', 'The source code, the data and the ownership are yours, not ours.', ['Source code', 'Data', 'Ownership']],
      ],
      labels: ['Bespoke', 'Prototype first', 'Yours', 'After launch'],
      groups: [
        ['What we build', ['Apps for iOS and Android', 'Web applications', 'Customer portals', 'Internal systems']],
        ['How it runs', ['Analysis', 'Clickable prototype', 'Short build steps', 'Delivery']],
        ['Afterwards', ['Maintenance', 'Monitoring', 'New features', 'One point of contact']],
      ],
    },
  },
  'ux-ui-web-design': {
    nl: {
      stats: [
        [1, '', 'designsysteem', 'voor al je schermen, zodat alles hetzelfde aanvoelt en sneller te bouwen is.', ['Kleur', 'Typografie', 'Componenten', 'Toegankelijkheid']],
        [3, '', 'schermformaten', 'vanaf de eerste schets: telefoon, tablet en desktop.', ['Telefoon', 'Tablet', 'Desktop']],
      ],
      labels: ['Voor je gebruikers', 'Op elk apparaat', 'Eén systeem'],
      groups: [
        ['Wat we ontwerpen', ['Websites', 'Apps', 'Dashboards', 'Klantportalen']],
        ['Hoe we het toetsen', ['Schetsen', 'Klikbaar prototype', 'Testen met gebruikers']],
        ['Wat je krijgt', ['Designsysteem', 'Schermen voor elk formaat', 'Overdracht naar de bouw']],
      ],
    },
    en: {
      stats: [
        [1, '', 'design system', 'for all your screens, so everything feels the same and builds faster.', ['Colour', 'Typography', 'Components', 'Accessibility']],
        [3, '', 'screen sizes', 'from the first sketch: phone, tablet and desktop.', ['Phone', 'Tablet', 'Desktop']],
      ],
      labels: ['For your users', 'On every device', 'One system'],
      groups: [
        ['What we design', ['Websites', 'Apps', 'Dashboards', 'Customer portals']],
        ['How we test it', ['Sketches', 'Clickable prototype', 'Testing with users']],
        ['What you get', ['Design system', 'Screens for every size', 'Handover to the build']],
      ],
    },
  },
  'business-automation': {
    nl: {
      stats: [
        [1, '', 'businesscase', 'met echte cijfers, vóór we iets bouwen. Je weet wanneer het is terugverdiend.', ['Kosten', 'Besparing', 'Terugverdienpunt']],
        [3, '', 'dingen die we meten', 'voor en na: doorlooptijd, fouten en uren.', ['Doorlooptijd', 'Fouten', 'Uren']],
      ],
      labels: ['Onderbouwd', 'Sneller en strakker', 'Tijd terug'],
      groups: [
        ['Waar het begint', ['Overtypen', 'Losse spreadsheets', 'Handmatige controles', 'Wachten op elkaar']],
        ['Wat we automatiseren', ['Orders', 'Facturen', 'Planning', 'Rapportages']],
        ['Wat je krijgt', ['Businesscase', 'Werkende automatisering', 'Meting achteraf']],
      ],
    },
    en: {
      stats: [
        [1, '', 'business case', 'with real numbers, before we build anything. You know when it has paid for itself.', ['Cost', 'Saving', 'Break even']],
        [3, '', 'things we measure', 'before and after: lead time, errors and hours.', ['Lead time', 'Errors', 'Hours']],
      ],
      labels: ['Backed by numbers', 'Faster and tighter', 'Time back'],
      groups: [
        ['Where it starts', ['Retyping', 'Loose spreadsheets', 'Manual checks', 'Waiting on each other']],
        ['What we automate', ['Orders', 'Invoices', 'Planning', 'Reports']],
        ['What you get', ['Business case', 'Working automation', 'Measurement afterwards']],
      ],
    },
  },
  'rpa-and-bots': {
    nl: {
      stats: [
        [24, '/7', 'aan het werk', 'Een bot kent geen kantoortijden en doet elke stap elke keer hetzelfde.', ['Dag', 'Nacht', 'Weekend']],
        [0, '', 'systemen vervangen', 'Een bot werkt op de schermen en systemen die je al hebt.', ['Je boekhouding', 'Je planning', 'Je portalen']],
      ],
      labels: ['Altijd aan', 'Op wat je hebt', 'Na te kijken'],
      groups: [
        ['Werk voor een bot', ['Gegevens overzetten', 'Facturen verwerken', 'Rapporten ophalen', 'Portalen bijwerken']],
        ['Werkt op', ['Webportalen', 'Desktopprogramma\'s', 'Spreadsheets', 'Mail']],
        ['Wat je krijgt', ['Werkende bot', 'Logboek per actie', 'Beheer en bewaking']],
      ],
    },
    en: {
      stats: [
        [24, '/7', 'at work', 'A bot has no office hours and does every step the same way every time.', ['Day', 'Night', 'Weekend']],
        [0, '', 'systems replaced', 'A bot works on the screens and systems you already have.', ['Your accounting', 'Your planning', 'Your portals']],
      ],
      labels: ['Always on', 'On what you have', 'Traceable'],
      groups: [
        ['Work for a bot', ['Moving data', 'Processing invoices', 'Fetching reports', 'Updating portals']],
        ['Works on', ['Web portals', 'Desktop programs', 'Spreadsheets', 'Mail']],
        ['What you get', ['Working bot', 'Log of every action', 'Management and monitoring']],
      ],
    },
  },
  'crm-and-business-systems': {
    nl: {
      stats: [
        [1, '', 'bron van waarheid', 'voor klanten, orders en afspraken. Iedereen kijkt naar hetzelfde.', ['Klanten', 'Orders', 'Afspraken', 'Taken']],
        [100, '%', 'jouw werkwijze', 'Jouw stappen, jouw woorden en jouw rollen, niet die van een pakket.', ['Workflow', 'Terminologie', 'Rollen']],
      ],
      labels: ['Jouw werkwijze', 'Eén waarheid', 'Denkt mee'],
      groups: [
        ['Wat erin zit', ['Klantkaart', 'Offertes en orders', 'Planning', 'Dashboard']],
        ['Voor wie', ['Verkoop', 'Binnendienst', 'Buitendienst', 'Directie']],
        ['Optioneel', ['AI die meedenkt', 'Koppeling met boekhouding', 'Klantportaal']],
      ],
    },
    en: {
      stats: [
        [1, '', 'source of truth', 'for customers, orders and appointments. Everyone looks at the same thing.', ['Customers', 'Orders', 'Appointments', 'Tasks']],
        [100, '%', 'your way of working', 'Your steps, your words and your roles, not those of a package.', ['Workflow', 'Terminology', 'Roles']],
      ],
      labels: ['Your way of working', 'One truth', 'Thinks along'],
      groups: [
        ['What is in it', ['Customer card', 'Quotes and orders', 'Planning', 'Dashboard']],
        ['For whom', ['Sales', 'Back office', 'Field staff', 'Management']],
        ['Optional', ['AI that thinks along', 'Link with accounting', 'Customer portal']],
      ],
    },
  },
  'ai-assistants': {
    nl: {
      stats: [
        [100, '%', 'in eigen beheer', 'Je data blijft in je eigen omgeving en voldoet aan de AVG.', ['Eigen omgeving', 'AVG', 'Jouw regels']],
        [0, '', 'licenties per gebruiker', 'Eén oplossing voor het hele team, hoeveel collega\'s er ook bij komen.', ['Hele team', 'Eén oplossing']],
      ],
      labels: ['Jouw context', 'Jouw data', 'Voor iedereen'],
      groups: [
        ['Waar hij van leert', ['Handboeken', 'Contracten', 'Productinformatie', 'Eerdere antwoorden']],
        ['Waar hij helpt', ['Vragen van collega\'s', 'Klantvragen', 'Zoeken in documenten', 'Samenvatten']],
        ['Wat je krijgt', ['Antwoord met bron', 'Eigen omgeving', 'Beheer en bijsturen']],
      ],
    },
    en: {
      stats: [
        [100, '%', 'under your control', 'Your data stays in your own environment and complies with the GDPR.', ['Own environment', 'GDPR', 'Your rules']],
        [0, '', 'licences per user', 'One solution for the whole team, however many colleagues join.', ['Whole team', 'One solution']],
      ],
      labels: ['Your context', 'Your data', 'For everyone'],
      groups: [
        ['What it learns from', ['Manuals', 'Contracts', 'Product information', 'Earlier answers']],
        ['Where it helps', ['Questions from colleagues', 'Customer questions', 'Searching documents', 'Summarising']],
        ['What you get', ['Answer with source', 'Own environment', 'Management and tuning']],
      ],
    },
  },
  'ai-scan-en-roadmap': {
    nl: {
      stats: [
        [1, '', 'vaste prijs', 'en één vaste einddatum. Je weet vooraf wat je koopt.', ['Vaste prijs', 'Vaste einddatum']],
        [3, '', 'cijfers per kans', 'Wat het kost, wat het per maand bespaart en wanneer het is terugverdiend.', ['Kosten', 'Besparing per maand', 'Terugverdientijd']],
      ],
      labels: ['Vast', 'In cijfers', 'Onafhankelijk', 'Van jou'],
      groups: [
        ['Wat we doorlichten', ['Processen', 'Systemen', 'Data', 'Terugkerend werk']],
        ['Wat je krijgt', ['Kansen op volgorde', 'Kosten en besparing', 'Roadmap in fases']],
        ['Daarna', ['Zelf uitvoeren', 'Samen bouwen', 'Geen verplichting']],
      ],
    },
    en: {
      stats: [
        [1, '', 'fixed price', 'and one fixed end date. You know up front what you are buying.', ['Fixed price', 'Fixed end date']],
        [3, '', 'figures per opportunity', 'What it costs, what it saves per month and when it has paid for itself.', ['Cost', 'Saving per month', 'Payback time']],
      ],
      labels: ['Fixed', 'In numbers', 'Independent', 'Yours'],
      groups: [
        ['What we examine', ['Processes', 'Systems', 'Data', 'Recurring work']],
        ['What you get', ['Opportunities in order', 'Cost and saving', 'Roadmap in phases']],
        ['Afterwards', ['Do it yourself', 'Build it together', 'No obligation']],
      ],
    },
  },
  'ai-agents-op-maat': {
    nl: {
      stats: [
        [1, '', 'taak per agent', 'Een taak die je kunt aanwijzen, geen algemene assistent.', ['Eén taak', 'Duidelijke grens']],
        [100, '%', 'vastgelegd', 'Elke stap staat in het logboek, dus elke beslissing is na te kijken.', ['Logboek', 'Wie besliste', 'Wanneer']],
      ],
      labels: ['Eén taak', 'Jij bepaalt', 'Na te kijken', 'Afgerekend op uren'],
      groups: [
        ['Taken voor een agent', ['Servicedesk', 'Orderverwerking', 'Planning', 'Facturen controleren']],
        ['Jij houdt de regie', ['Wat hij zelf beslist', 'Wat een collega eerst ziet', 'Logboek']],
        ['Wat je krijgt', ['Werkende agent', 'Meting van bespaarde uren', 'Beheer']],
      ],
    },
    en: {
      stats: [
        [1, '', 'task per agent', 'A task you can point to, not a general assistant.', ['One task', 'A clear limit']],
        [100, '%', 'recorded', 'Every step is in the log, so every decision can be checked.', ['Log', 'Who decided', 'When']],
      ],
      labels: ['One task', 'You decide', 'Traceable', 'Measured in hours'],
      groups: [
        ['Tasks for an agent', ['Service desk', 'Order processing', 'Planning', 'Checking invoices']],
        ['You stay in control', ['What it decides itself', 'What a colleague sees first', 'Log']],
        ['What you get', ['Working agent', 'Measurement of hours saved', 'Management']],
      ],
    },
  },
  'modernising-systems': {
    nl: {
      stats: [
        [2, '', 'routes', 'eerlijk naast elkaar: moderniseren of herbouwen. We zeggen welke bij jou past.', ['Moderniseren', 'Herbouwen']],
        [1, '', 'stap tegelijk', 'Je operatie loopt door terwijl we onderdeel voor onderdeel vernieuwen.', ['In fases', 'Zonder stilstand']],
      ],
      labels: ['Behouden', 'Minder risico', 'Eerlijk advies'],
      groups: [
        ['Waar je het aan merkt', ['Trage schermen', 'Niemand durft eraan te komen', 'Geen koppelingen', 'Oude techniek']],
        ['Hoe we het doen', ['Doorlichting', 'Plan in fases', 'Onderdeel voor onderdeel']],
        ['Wat je krijgt', ['Advies met onderbouwing', 'Vernieuwd systeem', 'Beheer daarna']],
      ],
    },
    en: {
      stats: [
        [2, '', 'routes', 'side by side, honestly: modernise or rebuild. We tell you which fits.', ['Modernise', 'Rebuild']],
        [1, '', 'step at a time', 'Your operation keeps running while we renew it part by part.', ['In phases', 'No standstill']],
      ],
      labels: ['Keep what works', 'Less risk', 'Honest advice'],
      groups: [
        ['How you notice it', ['Slow screens', 'Nobody dares to touch it', 'No integrations', 'Old technology']],
        ['How we do it', ['Review', 'Plan in phases', 'Part by part']],
        ['What you get', ['Advice with reasoning', 'Renewed system', 'Management afterwards']],
      ],
    },
  },
  'system-integration': {
    nl: {
      stats: [
        [1, '', 'keer invoeren', 'en het staat overal goed. In je boekhouding, je planning en je webshop.', ['Boekhouding', 'Planning', 'Webshop', 'CRM']],
        [0, '', 'keer overtypen', 'Wat het ene systeem weet, weet het andere ook. Minder fouten, één beeld.', ['Minder fouten', 'Eén beeld']],
      ],
      labels: ['Eén keer invoeren', 'Betere data', 'Eén beeld'],
      groups: [
        ['Wat we koppelen', ['Boekhouding', 'CRM', 'Webshop', 'Planning']],
        ['Hoe', ['API\'s', 'Bestandsuitwisseling', 'Maatwerk waar het moet']],
        ['Wat je krijgt', ['Werkende koppeling', 'Bewaking en meldingen', 'Beheer']],
      ],
    },
    en: {
      stats: [
        [1, '', 'time entering it', 'and it is right everywhere. In your accounting, your planning and your shop.', ['Accounting', 'Planning', 'Web shop', 'CRM']],
        [0, '', 'times retyping', 'What one system knows, the other knows too. Fewer errors, one picture.', ['Fewer errors', 'One picture']],
      ],
      labels: ['Enter it once', 'Better data', 'One picture'],
      groups: [
        ['What we connect', ['Accounting', 'CRM', 'Web shop', 'Planning']],
        ['How', ['APIs', 'File exchange', 'Custom where needed']],
        ['What you get', ['Working integration', 'Monitoring and alerts', 'Management']],
      ],
    },
  },
  'business-advisory': {
    nl: {
      stats: [
        [1, '', 'plan', 'met prioriteiten, zodat je weet wat je als eerste doet.', ['Prioriteiten', 'Volgorde', 'Eerste stap']],
        [0, '', 'verkooppraat', 'Het advies is onafhankelijk, ook als het antwoord geen nieuwe software is.', ['Onafhankelijk', 'Eerlijk']],
      ],
      labels: ['Helder beeld', 'Onafhankelijk', 'Opgelost', 'Een plan'],
      groups: [
        ['Waar we naar kijken', ['Processen', 'Systemen', 'Kosten', 'Waar het vastloopt']],
        ['Wat je krijgt', ['Beeld van de knelpunten', 'Wat het je kost', 'Plan met prioriteiten']],
        ['Daarna', ['Voor je opgelost', 'Op maandbasis draaiend gehouden']],
      ],
    },
    en: {
      stats: [
        [1, '', 'plan', 'with priorities, so you know what to do first.', ['Priorities', 'Order', 'First step']],
        [0, '', 'sales talk', 'The advice is independent, even when the answer is not new software.', ['Independent', 'Honest']],
      ],
      labels: ['A clear picture', 'Independent', 'Solved', 'A plan'],
      groups: [
        ['What we look at', ['Processes', 'Systems', 'Costs', 'Where it gets stuck']],
        ['What you get', ['Picture of the bottlenecks', 'What it costs you', 'Plan with priorities']],
        ['Afterwards', ['Solved for you', 'Kept running month by month']],
      ],
    },
  },
};
