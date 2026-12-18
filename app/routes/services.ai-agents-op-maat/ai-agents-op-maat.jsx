import { ServiceBlocks } from '~/components/service-blocks';
import { JourneyScene } from '~/components/journey-scene';
import { StampScene } from '~/components/stamp-scene';
import { ServiceDepth } from '~/components/service-depth';
import { ServiceFaq } from '~/components/service-faq/service-faq';
import { faqSchema, getSeo } from '~/seo-data';
import { CountUp } from '~/components/count-up/count-up';
import { DecoderText } from '~/components/decoder-text';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import { getService, getAdjacentServices } from '~/services-data';
import { useInViewport } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';
import { useLocale, useUi } from '~/i18n';
import { Suspense, lazy, useRef } from 'react';
import styles from './ai-agents-op-maat.module.css';

const SLUG = 'ai-agents-op-maat';

const DisplacementSphere = lazy(() =>
  import('~/components/displacement-sphere').then(module => ({
    default: module.DisplacementSphere,
  }))
);

const metaSeo = getSeo(SLUG);
const revealOptions = { rootMargin: '0px 0px -12% 0px' };

const copy = {
  en: {
    heroTitle: 'An agent that does the work, not one that answers questions about it.',
    heroText:
      'We build AI agents around one job in your business. They read what comes in, look things up in your own systems, decide what should happen, carry it out and hand over to a colleague where judgement is really needed.',
    pitchTitle: 'A chatbot answers. An agent acts.',
    pitchText:
      'That is the whole difference. We build agents for the heavy, recurring work of a business: customer service, order intake, planning, files and invoicing. It does not matter whether you sell online, run a kitchen, send people on the road or bill by the hour. Where volume is high and a missed message costs money, an agent earns its keep.',
    benefits: [
      {
        stat: 1,
        suffix: '',
        title: 'One job at a time',
        text: 'We build around a task you can point at, with a number next to it. Not a general assistant that does a bit of everything and nothing properly.',
      },
      {
        stat: 100,
        suffix: '%',
        title: 'Of the steps logged',
        text: 'Every decision is written down with the reason behind it, so you can check any case afterwards instead of taking our word for it.',
      },
      {
        stat: 0,
        suffix: '',
        title: 'Surprises in your systems',
        text: 'You set what it decides alone, what a colleague sees first and where it has to stop and ask. Those limits are agreed before we build.',
      },
      {
        stat: 2,
        suffix: ' weeks',
        title: 'Before the first numbers',
        text: 'We measure the job before the agent exists and again once it runs, so the decision to extend or stop is made on figures.',
      },
    ],
    depth: {
      compare: {
        title: 'The work your office can barely keep up with.',
        lead: 'The more customers, orders and people you have, the more comes in at the office. This is where it jams, whatever sector you are in.',
        before: [
          'Customer questions wait until someone has time to look up the order.',
          'Orders and requests arrive as mail, PDF and phone notes and are retyped one by one.',
          'The planning is rebuilt by hand every time something changes.',
          'Finished work waits for weeks before it is checked and invoiced.',
          'Knowing which agreement or price applies means asking the one colleague who knows.',
        ],
        after: [
          'The customer gets an answer with the real status within minutes, day and night.',
          'Every order is in the system complete and checked, whatever form it came in.',
          'The planning is recalculated the moment something changes, a colleague only approves.',
          'Finished work becomes a draft invoice the same day.',
          'The agreement, the price and the history are next to every request before anyone asks.',
        ],
      },
      uses: {
        title: 'What people put an agent on.',
        lead: 'Four heavy jobs we see in almost every sector, from webshops and hospitality to construction, care and logistics, and where an agent earns its keep fastest.',
        items: [
          {
            title: 'Customer service and service desk',
            text: 'Where is my order, can I return this, the heating has stopped, can I move my appointment. The agent reads the question, looks up the order, the contract or the file, answers or plans, and hands over to a colleague when it gets personal.',
          },
          {
            title: 'Order intake and planning',
            text: 'Orders, reservations and jobs that arrive as mail, PDF or spreadsheet are read out in full, checked for what is missing, entered in your own system and planned. Exceptions go to a colleague with the reason next to them.',
          },
          {
            title: 'From job to invoice',
            text: 'The agent checks finished work against the quote, the agreement and the hours and materials booked, prepares the invoice and flags what does not add up. Invoicing no longer waits for a quiet afternoon.',
          },
          {
            title: 'Company knowledge and reporting',
            text: 'Contracts, manuals, price agreements and years of mail made searchable for your own people, with the source next to every answer. Plus the weekly figures from all your systems in one report that is simply there on Monday.',
          },
        ],
      },
      steps: {
        title: 'How we build one.',
        lead: 'One agent at a time, with a measurement before and after, so you can see what it did instead of hearing what it should do.',
        items: [
          {
            title: 'Pick the job and measure it',
            text: 'We take one task and count what it costs you now: how often it happens, how long it takes and what goes wrong. That is the baseline everything is judged against later.',
          },
          {
            title: 'Agree the limits',
            text: 'What may the agent decide on its own, what does a colleague see first, where must it stop and ask, and which systems and data may it reach. We write that down before a line of code exists.',
          },
          {
            title: 'Build it into your own systems',
            text: 'The agent works where the work already is: your mail, your orders, your planning, your administration. No second place to look, no extra screen for your people to keep open.',
          },
          {
            title: 'Run it alongside your people first',
            text: 'In the first weeks it proposes and a colleague confirms. We watch where it is right, correct where it is not, and only widen what it may do alone once the numbers back it up.',
          },
          {
            title: 'Measure, tune, then extend',
            text: 'After a few weeks we put the figures next to the baseline: how many went through untouched, how much time the rest still takes, what went wrong. Those numbers decide whether we tune it, extend it or stop.',
          },
        ],
      },
      notes: {
        title: 'Worth knowing.',
        items: [
          {
            title: 'It stays yours',
            text: 'The agent runs on your own data in your own environment, and what it builds up belongs to you. We agree up front what may leave your systems.',
          },
          {
            title: 'It is not a replacement for your people',
            text: 'The agent takes the repeat work. The judgement, the exceptions and the customer who is upset stay with a colleague, and the agent makes sure they reach one faster.',
          },
          {
            title: 'The second one is cheaper',
            text: 'The hard part is getting into your systems safely and properly. Once that is done for the first agent, the next job is a fraction of the work.',
          },
        ],
      },
    },
    ctaTitle: 'Which job in your week would you hand over first?',
    ctaText:
      'It starts with an hour of conversation, with no obligation. We go through where the hours actually go, and work out whether an agent returns anything there. If it does not, we say so.',
  },
  nl: {
    heroTitle: 'Een agent die het werk doet, niet een die er vragen over beantwoordt.',
    heroText:
      'Wij bouwen AI-agents rond één taak in je bedrijf. Ze lezen wat binnenkomt, zoeken dingen op in je eigen systemen, bepalen wat er moet gebeuren, voeren het uit en geven het door aan een collega waar echt een oordeel nodig is.',
    pitchTitle: 'Een chatbot antwoordt. Een agent handelt.',
    pitchText:
      'Dat is het hele verschil. Wij bouwen agents voor het zware, terugkerende werk van een bedrijf: klantenservice, orderintake, planning, dossiers en facturatie. Het maakt niet uit of je online verkoopt, een keuken draait, mensen de weg op stuurt of uren factureert. Waar veel volume is en een gemist bericht geld kost, verdient een agent zich terug.',
    benefits: [
      {
        stat: 1,
        suffix: '',
        title: 'Taak tegelijk',
        text: 'We bouwen rond een taak die je kunt aanwijzen, met een getal ernaast. Geen algemene assistent die overal een beetje van doet en niets goed.',
      },
      {
        stat: 100,
        suffix: '%',
        title: 'Van de stappen vastgelegd',
        text: 'Elke beslissing staat opgeschreven met de reden erachter, zodat je elk geval achteraf kunt nakijken in plaats van ons op ons woord te geloven.',
      },
      {
        stat: 0,
        suffix: '',
        title: 'Verrassingen in je systemen',
        text: 'Jij bepaalt wat hij zelf beslist, wat een collega eerst ziet en waar hij moet stoppen en navragen. Die grenzen liggen vast voordat we bouwen.',
      },
      {
        stat: 2,
        suffix: ' weken',
        title: 'Tot de eerste cijfers',
        text: 'We meten de taak voordat de agent bestaat en opnieuw als hij draait, zodat uitbreiden of stoppen een besluit op cijfers is.',
      },
    ],
    depth: {
      compare: {
        title: 'Het werk dat je kantoor amper bijhoudt.',
        lead: 'Hoe meer klanten, orders en mensen je hebt, hoe meer er op kantoor binnenkomt. Hier loopt het vast, in welke branche je ook zit.',
        before: [
          'Klantvragen wachten tot iemand tijd heeft om de order erbij te zoeken.',
          'Orders en aanvragen komen binnen als mail, pdf en telefoonnotitie en worden één voor één overgetikt.',
          'De planning wordt bij elke wijziging met de hand opnieuw opgebouwd.',
          'Afgerond werk ligt weken te wachten op controle en facturatie.',
          'Welke afspraak of prijs geldt, weet alleen die ene collega.',
        ],
        after: [
          'De klant heeft binnen minuten antwoord met de echte status, dag en nacht.',
          'Elke order staat compleet en gecontroleerd in het systeem, in welke vorm hij ook binnenkwam.',
          'De planning wordt herberekend zodra er iets verandert, een collega geeft alleen akkoord.',
          'Afgerond werk is dezelfde dag een conceptfactuur.',
          'De afspraak, de prijs en de historie liggen naast elke aanvraag voordat iemand ernaar vraagt.',
        ],
      },
      uses: {
        title: 'Waar bedrijven een agent op zetten.',
        lead: 'Vier zware taken die we in bijna elke branche terugzien, van webshops en horeca tot bouw, zorg en logistiek, en waar een agent zich het snelst terugverdient.',
        items: [
          {
            title: 'Klantenservice en servicedesk',
            text: 'Waar blijft mijn bestelling, kan ik dit retourneren, de verwarming doet het niet, kan mijn afspraak verzet worden. De agent leest de vraag, zoekt de order, het contract of het dossier erbij, antwoordt of plant in, en geeft het door aan een collega als het persoonlijk wordt.',
          },
          {
            title: 'Orderintake en planning',
            text: 'Bestellingen, reserveringen en opdrachten die binnenkomen als mail, pdf of spreadsheet worden volledig uitgelezen, gecontroleerd op wat ontbreekt, in je eigen systeem gezet en ingepland. Uitzonderingen gaan naar een collega, met de reden erbij.',
          },
          {
            title: 'Van opdracht tot factuur',
            text: 'De agent legt afgerond werk naast de offerte, de afspraak en de geboekte uren en materialen, zet de factuur klaar en meldt wat niet klopt. Factureren wacht niet meer op een rustige middag.',
          },
          {
            title: 'Bedrijfskennis en rapportage',
            text: 'Contracten, handleidingen, prijsafspraken en jaren aan mail doorzoekbaar voor je eigen mensen, met de bron bij elk antwoord. Plus de weekcijfers uit al je systemen in één rapport dat er op maandag gewoon ligt.',
          },
        ],
      },
      steps: {
        title: 'Hoe we er een bouwen.',
        lead: 'Eén agent tegelijk, met een meting vooraf en achteraf, zodat je ziet wat hij deed in plaats van hoort wat hij zou moeten doen.',
        items: [
          {
            title: 'De taak kiezen en meten',
            text: 'We pakken één taak en tellen wat die je nu kost: hoe vaak hij voorkomt, hoe lang hij duurt en wat er misgaat. Dat is de nulmeting waar later alles tegen afgerekend wordt.',
          },
          {
            title: 'De grenzen afspreken',
            text: 'Wat mag de agent zelf beslissen, wat ziet een collega eerst, waar moet hij stoppen en navragen, en bij welke systemen en gegevens mag hij. Dat leggen we vast voordat er een regel code bestaat.',
          },
          {
            title: 'Bouwen in je eigen systemen',
            text: 'De agent werkt waar het werk al is: je mail, je orders, je planning, je administratie. Geen tweede plek om te kijken, geen extra scherm dat je mensen open moeten houden.',
          },
          {
            title: 'Eerst naast je mensen laten meelopen',
            text: 'De eerste weken stelt hij voor en bevestigt een collega. We kijken waar hij gelijk heeft, corrigeren waar niet, en breiden pas uit wat hij alleen mag doen als de cijfers dat dragen.',
          },
          {
            title: 'Meten, bijstellen, dan uitbreiden',
            text: 'Na een paar weken leggen we de cijfers naast de nulmeting: hoeveel er doorheen gingen zonder dat iemand eraan kwam, hoeveel tijd de rest nog kost, wat er misging. Die cijfers bepalen of we bijstellen, uitbreiden of stoppen.',
          },
        ],
      },
      notes: {
        title: 'Goed om te weten.',
        items: [
          {
            title: 'Hij blijft van jou',
            text: 'De agent draait op je eigen gegevens in je eigen omgeving, en wat hij opbouwt is van jou. We spreken vooraf af wat je systemen verlaat.',
          },
          {
            title: 'Het is geen vervanging van je mensen',
            text: 'De agent neemt het herhaalwerk. Het oordeel, de uitzonderingen en de klant die boos is blijven bij een collega, en de agent zorgt dat die er sneller bij komt.',
          },
          {
            title: 'De tweede is goedkoper',
            text: 'Het moeilijke deel is veilig en netjes in je systemen komen. Is dat voor de eerste agent gedaan, dan is de volgende taak een fractie van het werk.',
          },
        ],
      },
    },
    ctaTitle: 'Welke taak uit je week zou je als eerste weggeven?',
    ctaText:
      'Het begint met een gesprek van een uur, vrijblijvend. We gaan langs waar de uren echt blijven, en bepalen of een agent daar iets oplevert. Zo niet, dan zeggen we dat.',
  },
};

const journey = {
  en: {
    label: 'See it work',
    title: 'What an agent does with one job.',
    lead: 'The same five steps, whatever comes in.',
    items: [
      {
        name: 'Reads',
        text: 'The mail, the form, the PDF or the order. Whether it is a return from a webshop customer, a fault report or a request for a quote, the agent understands what it is about.',
      },
      {
        name: 'Looks it up',
        text: 'In your own systems: the order, the customer, the contract, the stock, the planning. Everything a colleague has to go and find today is already next to it.',
      },
      {
        name: 'Decides',
        text: 'Within the limits you have set. Is it covered by the warranty, the contract, the agreement? When in doubt it does not decide itself, it puts the question to a colleague.',
      },
      {
        name: 'Carries it out',
        text: 'It plans the appointment, enters the order, creates the return or prepares the invoice. The result is in your own software, not in a separate chat window.',
      },
      {
        name: 'Hands over',
        text: 'A colleague sees what is ready and approves where that was agreed. Every step is in the log, so any decision can be checked afterwards.',
      },
    ],
  },
  nl: {
    label: 'Zie het werken',
    title: 'Wat een agent met één taak doet.',
    lead: 'Dezelfde vijf stappen, wat er ook binnenkomt.',
    items: [
      {
        name: 'Leest',
        text: 'De mail, het formulier, de pdf of de bestelling. Of het nu een retour van een webshopklant is, een storingsmelding of een offerteaanvraag, de agent begrijpt waar het over gaat.',
      },
      {
        name: 'Zoekt op',
        text: 'In je eigen systemen: de order, de klant, het contract, de voorraad, de planning. Alles wat een collega er nu bij moet zoeken, ligt er al naast.',
      },
      {
        name: 'Beslist',
        text: 'Binnen de grenzen die jij hebt gezet. Valt het onder de garantie, het contract, de afspraak? Bij twijfel beslist hij niet zelf en legt hij de vraag voor aan een collega.',
      },
      {
        name: 'Voert uit',
        text: 'Hij plant de afspraak in, zet de order in het systeem, maakt de retour aan of zet de factuur klaar. Het resultaat staat in je eigen software, niet in een los chatvenster.',
      },
      {
        name: 'Legt voor',
        text: 'Een collega ziet wat klaarstaat en geeft akkoord waar dat is afgesproken. Elke stap staat in het logboek, dus elke beslissing is achteraf na te kijken.',
      },
    ],
  },
};

export const meta = () => {
  return baseMeta({
    title: metaSeo.title,
    description: metaSeo.description,
    schema: faqSchema(metaSeo.faqs),
    service: SLUG,
  });
};

const Reveal = ({ children, className }) => {
  const ref = useRef();
  const visible = useInViewport(ref, true, revealOptions);
  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${className || ''}`}
      data-visible={visible}
    >
      {typeof children === 'function' ? children(visible) : children}
    </div>
  );
};

export const AiAgentsOpMaat = () => {
  const isHydrated = useHydrated();
  const locale = useLocale();
  const ui = useUi();
  const c = copy[locale];
  const service = getService(SLUG, locale);
  const { prev, next } = getAdjacentServices(SLUG, locale);

  return (
    <>
      <Section as="section" className={styles.hero} aria-labelledby="svc-title">
        {isHydrated && (
          <div className={styles.sphere} aria-hidden>
            <Suspense>
              <DisplacementSphere />
            </Suspense>
          </div>
        )}
        <div className={styles.heroFade} aria-hidden />
        <div className={styles.heroInner}>
          <Text className={styles.eyebrow} size="s" as="p">
            {ui.common.servicesEyebrow}
          </Text>
          <Heading id="svc-title" level={1} as="h1" className={styles.heroTitle}>
            <DecoderText text={c.heroTitle} delay={300} />
          </Heading>
          <Text size="xl" as="p" className={styles.heroText}>
            {c.heroText}
          </Text>
          <Link href="/contact" className={styles.heroButton}>
            {ui.common.discuss}
          </Link>
        </div>
      </Section>

      <Section as="section" className={styles.block}>
        <Reveal className={styles.pitch}>
          {visible => (
            <>
              <Heading level={2} as="h2" className={styles.pitchTitle}>
                <DecoderText text={c.pitchTitle} start={visible} />
              </Heading>
              <Text size="l" as="p" className={styles.pitchText}>
                {c.pitchText}
              </Text>
            </>
          )}
        </Reveal>
      </Section>

      <StampScene variant="agents" />

      <JourneyScene id="agent-journey" {...journey[locale]} />

      <Section as="section" className={styles.block}>
        <Reveal className={styles.stats}>
          {c.benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={styles.stat}
              style={{ '--delay': `${index * 130}ms` }}
            >
              <span className={styles.statNum}>
                <CountUp to={benefit.stat} suffix={benefit.suffix} />
              </span>
              <div className={styles.statBody}>
                <Heading level={4} as="h3" className={styles.statTitle}>
                  {benefit.title}
                </Heading>
                <Text size="l" as="p" className={styles.statText}>
                  {benefit.text}
                </Text>
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      <ServiceDepth depth={c.depth} scene />

      <ServiceBlocks slug={SLUG} />

      <ServiceFaq faqs={getSeo(SLUG, locale).faqs} />

      <Section as="section" className={styles.cta}>
        <Reveal className={styles.ctaInner}>
          {visible => (
            <>
              <Heading level={2} as="h2" className={styles.ctaTitle}>
                <DecoderText text={c.ctaTitle} start={visible} />
              </Heading>
              <Text size="l" as="p" className={styles.ctaText}>
                {c.ctaText}
              </Text>
              <Link href="/contact" className={styles.ctaButton}>
                {ui.common.discuss}
              </Link>
              <nav className={styles.pager} aria-label="More services">
                {prev ? (
                  <Link href={`/services/${prev.slug}`} className={styles.pagerLink}>
                    <span className={styles.pagerDir}>{ui.common.previous}</span>
                    <span className={styles.pagerTitle}>{prev.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link
                    href={`/services/${next.slug}`}
                    className={`${styles.pagerLink} ${styles.pagerNext}`}
                  >
                    <span className={styles.pagerDir}>{ui.common.next}</span>
                    <span className={styles.pagerTitle}>{next.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </>
          )}
        </Reveal>
      </Section>
      <Footer />
    </>
  );
};
