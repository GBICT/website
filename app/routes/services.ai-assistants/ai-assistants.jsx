import { ServiceBlocks } from '~/components/service-blocks';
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
import styles from './ai-assistants.module.css';

const SLUG = 'ai-assistants';

const DisplacementSphere = lazy(() =>
  import('~/components/displacement-sphere').then(module => ({
    default: module.DisplacementSphere,
  }))
);

const metaSeo = getSeo(SLUG);
const revealOptions = { rootMargin: '0px 0px -12% 0px' };

const copy = {
  en: {
    heroTitle: 'Put an AI to work on everything you know.',
    heroText:
      'A custom AI assistant, trained on your own documents and data, answering your team and your customers in seconds. Inside your own environment, never anyone else’s.',
    pitchTitle: 'It knows your business, because we build it on your business.',
    pitchText:
      'Not a generic chatbot with your logo on it. We train it on your own policies, products, data and processes, so it answers the way someone who knows your company inside out would answer, only in seconds and never off sick.',
    benefits: [
      { stat: 100, suffix: '%', title: 'Trained on your own data', text: 'It answers from your own documents, policies and records, not the open internet, so every answer actually fits your business.' },
      { stat: 24, suffix: '/7', title: 'Always answering', text: 'Your customers and your team get a clear answer straight away, in your own tone, by chat or by voice, day and night.' },
      { stat: 1, suffix: '', title: 'Assistant for the whole team', text: 'No licence per person. One assistant serves everyone, so the cost never climbs as your team grows.' },
      { stat: 0, suffix: '', title: 'Data leaves your environment', text: 'Everything runs inside your own environment. No business data goes to a third party, so you stay compliant with the GDPR.' },
    ],
    depth: {
      compare: {
        title: 'The same question, before and after.',
        lead:
          'Most businesses answer the same forty questions every week. What does this product cost, where is my order, which supplier did we use, what does the policy say. Every answer costs someone five minutes and a break in their work.',
        before: [
          'A customer mails a question, it waits until someone has time.',
          'Your own people search three systems and a shared drive for the answer.',
          'The colleague who knows it is on holiday, so the question waits a week.',
          'The same answer gets written out again by a different person, slightly differently.',
          'Nobody knows which questions come back the most, so nothing gets fixed.',
        ],
        after: [
          'The question gets a complete answer in seconds, day and night.',
          'The answer comes from your own documents, so it is the answer you would give.',
          'Your people ask it too, and stop interrupting each other.',
          'Every answer is the same, because it comes from one source.',
          'You see what gets asked most, so you know what to improve first.',
        ],
      },
      uses: {
        title: 'Where it earns its keep.',
        lead:
          'An assistant is worth building where the same work comes back. These are the four we get asked for most.',
        items: [
          {
            title: 'Customer questions',
            text: 'Delivery times, product details, order status, opening hours, warranty. It answers in your tone, in chat on your site or by mail, and hands over to a colleague the moment a question needs a person.',
          },
          {
            title: 'An answer desk for your own team',
            text: 'New people ask it instead of asking a colleague. Procedures, prices, agreements per customer, how a system works. The knowledge that now lives in three heads becomes something anyone can reach.',
          },
          {
            title: 'Reading and sorting documents',
            text: 'Quotes, invoices, contracts, forms, reports. It pulls out what matters, puts it in the right place and flags what does not add up, so nobody retypes a PDF again.',
          },
          {
            title: 'Answering the phone',
            text: 'A voice assistant that picks up when everyone is busy, answers the simple questions, takes a message and passes the rest on with the context already written down.',
          },
        ],
      },
      steps: {
        title: 'From a conversation to something that runs.',
        lead:
          'We never start by building. We start by finding the work that actually costs you time, because an assistant pointed at the wrong job is a demo, not a result.',
        items: [
          {
            title: 'We find the job',
            text: 'A session with the people who do the work. Which questions come back, how long does an answer take now, what does it cost in hours per week. We come out of it with one job to start with and the number it has to beat.',
          },
          {
            title: 'We gather the knowledge',
            text: 'Your documents, your policy, your product data, your systems. We clean it up, structure it and decide what the assistant may say and what it must hand over. This step decides whether the answers are any good.',
          },
          {
            title: 'We build it and test it in the real work',
            text: 'You get a working version within weeks, not months. Your own people try it on real questions and tell us where it is wrong. We adjust until the answers are ones you would sign your name under.',
          },
          {
            title: 'It goes live and keeps getting better',
            text: 'It goes into your site, your mail or your phone line. We watch what gets asked, where it hands over and what it misses, and keep improving it. The work it handles grows from there.',
          },
        ],
      },
      notes: {
        title: 'Three things worth asking any supplier.',
        items: [
          {
            title: 'Where does your data live',
            text: 'Ours runs inside your own environment. Your documents and customer data do not go to a third party, so you stay on the right side of the GDPR without a separate agreement per tool.',
          },
          {
            title: 'What happens when it does not know',
            text: 'A good assistant says it does not know and hands over to a person. One that invents an answer costs you more than it saves, so we build the handover before we build the answers.',
          },
          {
            title: 'What does it cost as you grow',
            text: 'No licence per user. One assistant serves the whole team, so a bigger team does not mean a bigger bill every month.',
          },
        ],
      },
    },
    ctaTitle: 'Ready to put your knowledge to work?',
    ctaText:
      'It starts with a conversation and an analysis, with no obligation. We build it on your knowledge, in your environment, and show you exactly what it delivers.',
  },
  nl: {
    heroTitle: 'Zet AI aan het werk op alles wat je weet.',
    heroText:
      'Een AI-assistent op maat, getraind op je eigen documenten en data, die je team en je klanten binnen seconden antwoord geeft. Binnen je eigen omgeving, nooit die van een ander.',
    pitchTitle: 'Het kent je bedrijf, omdat we het op je bedrijf bouwen.',
    pitchText:
      'Geen generieke chatbot met jouw logo erop. We trainen hem op je eigen beleid, producten, data en processen, zodat hij antwoordt zoals iemand die je bedrijf door en door kent zou antwoorden, alleen in seconden en nooit ziek.',
    benefits: [
      { stat: 100, suffix: '%', title: 'Getraind op je eigen data', text: 'Hij antwoordt vanuit je eigen documenten, beleid en gegevens, niet het open internet, zodat elk antwoord echt bij je bedrijf past.' },
      { stat: 24, suffix: '/7', title: 'Altijd antwoord', text: 'Je klanten en je team krijgen meteen een helder antwoord, in je eigen toon, via chat of spraak, dag en nacht.' },
      { stat: 1, suffix: '', title: 'Eén assistent voor het hele team', text: 'Geen licentie per persoon. Eén assistent bedient iedereen, zodat de kosten nooit stijgen naarmate je team groeit.' },
      { stat: 0, suffix: '', title: 'Data verlaat je omgeving', text: 'Alles draait binnen je eigen omgeving. Er gaat geen bedrijfsdata naar een derde partij, zodat je voldoet aan de AVG.' },
    ],
    depth: {
      compare: {
        title: 'Dezelfde vraag, ervoor en erna.',
        lead:
          'De meeste bedrijven beantwoorden elke week dezelfde veertig vragen. Wat kost dit product, waar blijft mijn order, welke leverancier hadden we, wat staat er in de voorwaarden. Elk antwoord kost iemand vijf minuten en een onderbreking.',
        before: [
          'Een klant mailt een vraag en die blijft liggen tot iemand tijd heeft.',
          'Je eigen mensen zoeken het antwoord in drie systemen en een gedeelde map.',
          'De collega die het weet is op vakantie, dus de vraag wacht een week.',
          'Hetzelfde antwoord wordt opnieuw uitgetypt door iemand anders, net even anders.',
          'Niemand weet welke vragen het vaakst terugkomen, dus er wordt niets opgelost.',
        ],
        after: [
          'De vraag krijgt binnen seconden een volledig antwoord, dag en nacht.',
          'Het antwoord komt uit je eigen documenten, dus het is het antwoord dat jij zou geven.',
          'Je eigen mensen vragen het ook, en storen elkaar niet meer.',
          'Elk antwoord is hetzelfde, omdat het uit één bron komt.',
          'Je ziet waar het meest naar gevraagd wordt, dus je weet wat je eerst moet oplossen.',
        ],
      },
      uses: {
        title: 'Waar het zich terugverdient.',
        lead:
          'Een assistent is het bouwen waard waar hetzelfde werk steeds terugkomt. Dit zijn de vier waar het vaakst om gevraagd wordt.',
        items: [
          {
            title: 'Klantvragen',
            text: 'Levertijden, productdetails, orderstatus, openingstijden, garantie. Hij antwoordt in jouw toon, in de chat op je site of per mail, en geeft het door aan een collega zodra een vraag een mens nodig heeft.',
          },
          {
            title: 'Een vraagbaak voor je eigen team',
            text: 'Nieuwe mensen vragen het aan hem in plaats van aan een collega. Procedures, prijzen, afspraken per klant, hoe een systeem werkt. De kennis die nu in drie hoofden zit wordt iets wat iedereen kan bereiken.',
          },
          {
            title: 'Documenten lezen en sorteren',
            text: 'Offertes, facturen, contracten, formulieren, rapporten. Hij haalt eruit wat ertoe doet, zet het op de juiste plek en meldt wat niet klopt, zodat niemand nog een pdf overtypt.',
          },
          {
            title: 'De telefoon opnemen',
            text: 'Een spraakassistent die opneemt als iedereen bezet is, de simpele vragen beantwoordt, een bericht aanneemt en de rest doorgeeft met de context er al bij.',
          },
        ],
      },
      steps: {
        title: 'Van een gesprek naar iets dat draait.',
        lead:
          'We beginnen nooit met bouwen. We beginnen met uitzoeken welk werk je echt tijd kost, want een assistent op de verkeerde taak is een demo, geen resultaat.',
        items: [
          {
            title: 'We zoeken de taak',
            text: 'Een sessie met de mensen die het werk doen. Welke vragen komen terug, hoe lang duurt een antwoord nu, wat kost dat aan uren per week. Daar komen we uit met één taak om mee te beginnen en het getal dat verbeterd moet worden.',
          },
          {
            title: 'We verzamelen de kennis',
            text: 'Je documenten, je beleid, je productgegevens, je systemen. We ruimen dat op, brengen er structuur in en bepalen wat de assistent mag zeggen en wat hij moet doorgeven. Deze stap bepaalt of de antwoorden deugen.',
          },
          {
            title: 'We bouwen het en testen het in het echte werk',
            text: 'Je hebt binnen weken een werkende versie, geen maanden. Je eigen mensen proberen hem op echte vragen en zeggen waar hij ernaast zit. We stellen bij tot de antwoorden zijn wat jij zelf zou ondertekenen.',
          },
          {
            title: 'Hij gaat live en wordt beter',
            text: 'Hij komt in je site, je mail of je telefoonlijn. We kijken wat er gevraagd wordt, waar hij doorgeeft en wat hij mist, en blijven verbeteren. Het werk dat hij overneemt groeit van daaruit.',
          },
        ],
      },
      notes: {
        title: 'Drie dingen die je elke leverancier moet vragen.',
        items: [
          {
            title: 'Waar staat je data',
            text: 'De onze draait binnen je eigen omgeving. Je documenten en klantgegevens gaan niet naar een derde partij, dus je blijft aan de goede kant van de AVG zonder een aparte verwerkersovereenkomst per tool.',
          },
          {
            title: 'Wat gebeurt er als hij het niet weet',
            text: 'Een goede assistent zegt dat hij het niet weet en geeft het door aan een mens. Een die een antwoord verzint kost je meer dan hij oplevert, dus we bouwen de doorgifte vóór we de antwoorden bouwen.',
          },
          {
            title: 'Wat kost het als je groeit',
            text: 'Geen licentie per gebruiker. Eén assistent bedient het hele team, dus een groter team betekent niet elke maand een hogere rekening.',
          },
        ],
      },
    },
    ctaTitle: 'Klaar om je kennis aan het werk te zetten?',
    ctaText:
      'Het begint met een gesprek en een analyse, vrijblijvend. We bouwen het op jouw kennis, in jouw omgeving, en laten je precies zien wat het oplevert.',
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
    <div ref={ref} className={`${styles.reveal} ${className || ''}`} data-visible={visible}>
      {typeof children === 'function' ? children(visible) : children}
    </div>
  );
};

export const AiAssistants = () => {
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
