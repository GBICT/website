import { ServiceBlocks } from '~/components/service-blocks';
import { ServiceFaq } from '~/components/service-faq/service-faq';
import { faqSchema, getSeo } from '~/seo-data';
import { CountUp } from '~/components/count-up/count-up';
import { DecoderText } from '~/components/decoder-text';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { TypeStream } from '~/components/type-stream/type-stream';
import { baseMeta } from '~/utils/meta';
import { getService } from '~/services-data';
import { useInViewport } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';
import { useLocale } from '~/i18n';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import styles from './business-advisory.module.css';

const SLUG = 'business-advisory';

const DisplacementSphere = lazy(() =>
  import('~/components/displacement-sphere').then(module => ({
    default: module.DisplacementSphere,
  }))
);

const metaSeo = getSeo(SLUG);

const copy = {
  en: {
    eyebrow: 'Free introductory call',
    scrollCue: 'Follow the line',
    k: { problem: 'The problem', look: 'How we look', scope: 'What we look at', result: 'What you get', forms: 'Then you choose', after: 'After the advice', who: 'Who it is for' },
    phrases: [
      'Where work waits for someone',
      'What gets typed in twice',
      'Which list nobody trusts anymore',
      'What it costs you every week',
    ],
    resultText:
      'concrete plan with clear priorities, instead of a thick report that ends up in a drawer. You know exactly what to tackle first and what it returns.',
    ctaText:
      'Book a conversation with no obligation. We listen to how your business runs today and tell you honestly where we see the most room to win back time and money.',
    ctaButton: 'Book a conversation',
  },
  nl: {
    eyebrow: 'Vrijblijvend kennismaken',
    scrollCue: 'Volg de lijn',
    k: { problem: 'Het probleem', look: 'Hoe we kijken', scope: 'Wat we bekijken', result: 'Wat je krijgt', forms: 'Daarna kies jij', after: 'Na het advies', who: 'Voor wie' },
    phrases: [
      'Waar het werk op iemand wacht',
      'Wat twee keer wordt ingetypt',
      'Welk lijstje niemand meer vertrouwt',
      'Wat het je elke week kost',
    ],
    resultText:
      'concreet plan met heldere prioriteiten, in plaats van een dik rapport dat in een la belandt. Je weet precies wat je als eerste aanpakt en wat het oplevert.',
    ctaText:
      'Plan een vrijblijvend gesprek. We luisteren hoe je bedrijf vandaag draait en zeggen je eerlijk waar wij de meeste tijd en het meeste geld terug zien te halen.',
    ctaButton: 'Plan een gesprek',
  },
};

const nodeOptions = { rootMargin: '-45% 0px -45% 0px' };

export const meta = () => {
  return baseMeta({
    title: metaSeo.title,
    description: metaSeo.description,
    schema: faqSchema(metaSeo.faqs),
  });
};

const Step = ({ kicker, children }) => {
  const ref = useRef();
  const active = useInViewport(ref, false, nodeOptions);
  return (
    <div ref={ref} className={styles.step} data-on={active}>
      <div className={styles.nodeCol} aria-hidden>
        <span className={styles.node} />
      </div>
      <div className={styles.stepInner}>
        <Text className={styles.kicker} size="s" as="p">
          {kicker}
        </Text>
        {children}
      </div>
    </div>
  );
};

export const BusinessAdvisory = () => {
  const isHydrated = useHydrated();
  const trackRef = useRef();
  const [progress, setProgress] = useState(0);
  const locale = useLocale();
  const c = copy[locale];
  const service = getService(SLUG, locale);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let frame;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh * 0.5;
      const scrolled = vh * 0.5 - rect.top;
      // In steps of two percent, so the page is not rebuilt on every frame.
      const next = Math.round(Math.min(1, Math.max(0, scrolled / total)) * 50) / 50;
      setProgress(prev => (prev === next ? prev : next));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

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
            {c.eyebrow}
          </Text>
          <Heading id="svc-title" level={1} as="h1" className={styles.heroTitle}>
            <DecoderText text={service.title} delay={300} />
          </Heading>
          <Text size="xl" as="p" className={styles.heroText}>
            {service.statement}
          </Text>
          <div className={styles.heroActions}>
            <Link href="/contact?dienst=advies" className={styles.ctaButton}>
              {c.ctaButton}
            </Link>
            <Link href="#journey" className={styles.scrollCue}>
              {c.scrollCue}
            </Link>
          </div>
        </div>
      </Section>

      <div className={styles.wrap} id="journey">
        <div className={styles.track} ref={trackRef} style={{ '--progress': progress }}>
          <div className={styles.rail} aria-hidden>
            <div className={styles.railFill} />
          </div>

          <Step kicker={c.k.problem}>
            <Text size="xl" as="p" className={styles.stepText}>
              {service.body[0]}
            </Text>
          </Step>

          <Step kicker={c.k.look}>
            <Text size="l" as="p" className={styles.stepText}>
              {service.body[1]}
            </Text>
            <TypeStream phrases={c.phrases} className={styles.typeStream} />
          </Step>

          <Step kicker={c.k.scope}>
            <Text size="l" as="p" className={styles.stepText}>
              {service.body[2]}
            </Text>
          </Step>

          <Step kicker={c.k.result}>
            <span className={styles.statNum}>
              <CountUp to={1} />
            </span>
            <span className={styles.statLine} aria-hidden />
            <Text size="l" as="p" className={styles.stepText}>
              {c.resultText}
            </Text>
          </Step>

          <Step kicker={c.k.forms}>
            <Text size="l" as="p" className={styles.stepText}>
              {service.body[3]}
            </Text>
          </Step>

          <Step kicker={c.k.after}>
            <Text size="l" as="p" className={styles.stepText}>
              {service.body[4]}
            </Text>
          </Step>

          <Step kicker={c.k.who}>
            <Text size="l" as="p" className={styles.stepText}>
              {service.body[5]}
            </Text>
          </Step>
        </div>
      </div>

      <ServiceBlocks slug={SLUG} />

      <ServiceFaq faqs={getSeo(SLUG, locale).faqs} />

      <Section as="section" className={styles.cta}>
        <div className={styles.ctaInner}>
          <Heading level={2} as="h2" className={styles.ctaTitle}>
            {service.closing}
          </Heading>
          <Text size="l" as="p" className={styles.ctaText}>
            {c.ctaText}
          </Text>
          <Link href="/contact?dienst=advies" className={styles.ctaButton}>
            {c.ctaButton}
          </Link>
        </div>
      </Section>
      <Footer />
    </>
  );
};
