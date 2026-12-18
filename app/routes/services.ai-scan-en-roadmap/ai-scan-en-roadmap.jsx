import { ServiceBlocks } from '~/components/service-blocks';
import { RoadmapVisual } from '~/components/roadmap-visual';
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
import styles from './ai-scan-en-roadmap.module.css';

const SLUG = 'ai-scan-en-roadmap';

const DisplacementSphere = lazy(() =>
  import('~/components/displacement-sphere').then(module => ({
    default: module.DisplacementSphere,
  }))
);

const metaSeo = getSeo(SLUG);
const revealOptions = { rootMargin: '0px 0px -12% 0px' };

const copy = {
  en: {
    heroTitle: 'Find out where AI pays off, before you build anything.',
    heroText:
      'A short engagement with a fixed price that goes through your processes and tells you where AI earns money in your business, what each step costs and returns, and in which order to do it.',
    pitchTitle: 'The hard part is not the technology. It is knowing where to point it.',
    pitchText:
      'Almost anything can be automated these days. That is exactly the problem, because the question is no longer what is possible, but what is worth it. We answer that with numbers from your own business, not with a demo.',
    benefits: [
      {
        stat: 3,
        suffix: ' weeks',
        title: 'A fixed timeline',
        text: 'The end date is agreed up front, and so is the price. You know exactly what you are buying and when you get it.',
      },
      {
        stat: 100,
        suffix: '%',
        title: 'Built on your own numbers',
        text: 'Every opportunity gets a figure: what it costs to build, what it saves per month and how long before it has paid for itself.',
      },
      {
        stat: 0,
        suffix: '',
        title: 'Obligations afterwards',
        text: 'The result is yours. Take it to any supplier, or carry it out yourself.',
      },
      {
        stat: 1,
        suffix: '',
        title: 'Place to start',
        text: 'You leave with one first step that pays back fastest, not a list of twenty ideas.',
      },
    ],
    depth: {
      compare: {
        title: 'Why businesses get stuck on AI.',
        lead: 'Not because the technology does not work, but because nobody worked out where it belongs. This is what we keep seeing at the businesses that call us.',
        before: [
          'A tool was bought that nobody opens three months later.',
          'Everyone has an opinion about AI, nobody has a number.',
          'The supplier showed a demo, not what it does inside your work.',
          'Work starts where it is easy, not where it is expensive.',
          'Afterwards nobody knows whether it delivered anything.',
        ],
        after: [
          'You know which three places in your work cost the most, with the hours behind them.',
          'Each one has a figure: build cost, monthly saving, payback time.',
          'You also know where the answer is no, and why.',
          'You start with the step that returns money fastest.',
          'You have a baseline, so you can prove afterwards what it did.',
        ],
      },
      uses: {
        title: 'What we look at.',
        lead: 'We go through your work looking for the places where the same hours come back every week. These are the four where there is usually most to win.',
        items: [
          {
            title: 'Everything that gets typed in twice',
            text: 'Data moving from a mail into a system, from a PDF into a spreadsheet, from one package into another. We count the hours that go into it every week and what it costs in mistakes.',
          },
          {
            title: 'Questions that keep coming back',
            text: 'From customers and from your own people. How many there are, how long an answer takes, and how often someone has to interrupt a colleague to get one.',
          },
          {
            title: 'Work that leans on one person',
            text: 'The planning in someone’s head, the quote only they can write, the overview scraped together from three systems. That is a risk and almost always an opportunity.',
          },
          {
            title: 'Decisions made without numbers',
            text: 'Where you steer on instinct because the figure is not there in time. We look at which numbers you are missing and what it costs to actually have them.',
          },
        ],
      },
      steps: {
        title: 'How the scan runs.',
        lead: 'Three weeks, with a fixed end date. Most of your time goes into the first week, after that we work it out.',
        items: [
          {
            title: 'Meet and set the scope',
            text: 'An hour to agree which processes we go through and who we speak to. The price and the end date come out of that, before we start.',
          },
          {
            title: 'Sessions with the people who do the work',
            text: 'Not with management alone, but with the people on the floor. They know where it rubs. We follow the work from arrival to invoice and measure where the time goes.',
          },
          {
            title: 'Working out what it is worth',
            text: 'For each bottleneck we set out what it costs you now, what AI or automation can do about it, what that costs to build and what it returns per month. Where the sums do not work, we say so.',
          },
          {
            title: 'Going through the roadmap',
            text: 'A session where we walk the list with you, sorted by return. You take the document with you, with the figures and the assumptions behind each step, so you can check them yourself.',
          },
        ],
      },
      notes: {
        title: 'Worth knowing.',
        items: [
          {
            title: 'We are not selling a build here',
            text: 'The scan stands alone. If it turns out you are better off building nothing, that is the outcome and you have still saved money on it.',
          },
          {
            title: 'What we do not measure, we do not promise',
            text: 'Every figure in the roadmap comes from your own numbers, with the assumption written next to it. No percentages out of a brochure.',
          },
          {
            title: 'Your data stays inside',
            text: 'What we see during the scan stays with us and with you. Nothing goes to a model or a third party.',
          },
        ],
      },
    },
    ctaTitle: 'Curious where it sits in your business?',
    ctaText:
      'It starts with an hour of conversation, with no obligation. In it we work out together whether a scan is going to return anything, and if it is not, we say that too.',
  },
  nl: {
    heroTitle: 'Weet waar AI zich terugverdient, voordat je iets bouwt.',
    heroText:
      'Een kort traject met een vaste prijs dat je processen langsgaat en je vertelt waar AI in jouw bedrijf geld oplevert, wat elke stap kost en oplevert, en in welke volgorde je het doet.',
    pitchTitle: 'Het moeilijke is niet de techniek. Het is weten waar je hem op richt.',
    pitchText:
      'Bijna alles kan tegenwoordig geautomatiseerd worden. Juist dat is het probleem, want de vraag is niet meer wat er kan, maar wat het waard is. Dat beantwoorden we met cijfers uit je eigen bedrijf, niet met een demo.',
    benefits: [
      {
        stat: 3,
        suffix: ' weken',
        title: 'Een vaste doorlooptijd',
        text: 'De einddatum ligt vooraf vast, net als de prijs. Je weet precies wat je koopt en wanneer je het hebt.',
      },
      {
        stat: 100,
        suffix: '%',
        title: 'Op je eigen cijfers',
        text: 'Elke kans krijgt een bedrag: wat hij kost om te bouwen, wat hij per maand bespaart en hoe lang het duurt voor hij eruit is.',
      },
      {
        stat: 0,
        suffix: '',
        title: 'Verplichtingen achteraf',
        text: 'Het resultaat is van jou. Je kunt ermee naar elke leverancier, of het zelf uitvoeren.',
      },
      {
        stat: 1,
        suffix: '',
        title: 'Plek om te beginnen',
        text: 'Je gaat weg met één eerste stap die het snelst terugverdient, niet met een lijst van twintig ideeën.',
      },
    ],
    depth: {
      compare: {
        title: 'Waarom bedrijven vastlopen op AI.',
        lead: 'Niet omdat de techniek niet werkt, maar omdat niemand heeft uitgerekend waar hij hoort. Dit is wat we steeds terugzien bij bedrijven die ons bellen.',
        before: [
          'Er is een tool gekocht die na drie maanden niemand meer opent.',
          'Iedereen heeft een mening over AI, niemand heeft een getal.',
          'De leverancier liet een demo zien, niet wat het in jouw werk doet.',
          'Er wordt begonnen bij wat makkelijk is, niet bij wat duur is.',
          'Niemand weet achteraf of het iets heeft opgeleverd.',
        ],
        after: [
          'Je weet welke drie plekken in je werk het meeste kosten, met uren erbij.',
          'Per plek staat er een bedrag: bouwkosten, besparing per maand, terugverdientijd.',
          'Je weet ook waar het antwoord nee is, en waarom.',
          'Je begint bij de stap die het snelst geld oplevert.',
          'Je hebt een nulmeting, dus je kunt achteraf bewijzen wat het deed.',
        ],
      },
      uses: {
        title: 'Waar we naar kijken.',
        lead: 'We gaan je werk langs op de plekken waar dezelfde uren elke week terugkomen. Dit zijn de vier waar meestal het meeste te halen valt.',
        items: [
          {
            title: 'Alles wat twee keer wordt ingetypt',
            text: 'Gegevens die van een mail naar een systeem gaan, van een pdf naar een spreadsheet, van het ene pakket naar het andere. We tellen hoeveel uur per week daarin zit en wat het aan fouten kost.',
          },
          {
            title: 'Vragen die blijven terugkomen',
            text: 'Van klanten en van je eigen mensen. Hoeveel het er zijn, hoe lang een antwoord duurt, en hoe vaak iemand ervoor een collega moet storen.',
          },
          {
            title: 'Werk dat op één persoon leunt',
            text: 'De planning in iemands hoofd, de offerte die alleen zij kan maken, het overzicht dat uit drie systemen bij elkaar wordt geraapt. Dat is een risico en bijna altijd een kans.',
          },
          {
            title: 'Beslissingen zonder cijfers',
            text: 'Waar je stuurt op gevoel omdat het getal er niet op tijd is. We kijken welke cijfers je mist en wat het kost om ze wel te hebben.',
          },
        ],
      },
      steps: {
        title: 'Hoe de scan loopt.',
        lead: 'Drie weken, met een vaste einddatum. Het meeste van jouw tijd zit in de eerste week, daarna werken wij het uit.',
        items: [
          {
            title: 'Kennismaken en afbakenen',
            text: 'Een gesprek van een uur waarin we vaststellen welke processen we langsgaan en wie we spreken. Daar komt de prijs en de einddatum uit, voordat we beginnen.',
          },
          {
            title: 'Sessies met de mensen die het werk doen',
            text: 'Niet met de directie alleen, maar met de mensen op de werkvloer. Zij weten waar het schuurt. We volgen het werk van binnenkomst tot factuur en meten waar de tijd blijft.',
          },
          {
            title: 'Uitrekenen wat het waard is',
            text: 'Per knelpunt bepalen we wat het je nu kost, wat AI of automatisering eraan kan doen, wat dat kost om te bouwen en wat het per maand oplevert. Waar het niet uitkomt, zeggen we dat.',
          },
          {
            title: 'De roadmap doornemen',
            text: 'Een sessie waarin we de lijst met je doorlopen, op volgorde van opbrengst. Je krijgt het document mee, met per stap de cijfers en de aannames erachter, zodat je ze zelf kunt natrekken.',
          },
        ],
      },
      notes: {
        title: 'Goed om te weten.',
        items: [
          {
            title: 'We verkopen hier geen bouwwerk',
            text: 'De scan staat los. Komt eruit dat je beter niets kunt bouwen, dan is dat de uitkomst en heb je er alsnog geld mee bespaard.',
          },
          {
            title: 'Wat we niet meten, beloven we niet',
            text: 'Elk bedrag in de roadmap komt uit jouw eigen cijfers, met de aanname erbij. Geen percentages uit een brochure.',
          },
          {
            title: 'Je data blijft binnen',
            text: 'Wat we tijdens de scan zien, blijft bij ons en bij jou. Er gaat niets naar een model of een derde partij.',
          },
        ],
      },
    },
    ctaTitle: 'Benieuwd waar het bij jou zit?',
    ctaText:
      'Het begint met een gesprek van een uur, vrijblijvend. Daarin bepalen we samen of een scan iets gaat opleveren, en zo niet, dan zeggen we dat ook.',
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

export const AiScanEnRoadmap = () => {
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

      <RoadmapVisual />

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

      <ServiceDepth depth={c.depth} />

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
