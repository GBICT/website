import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { ScrollFill } from '~/components/scroll-fill';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { ThemeProvider } from '~/components/theme-provider';
import { useInViewport, useScrollRest } from '~/hooks';
import { useLocale, useUi } from '~/i18n';
import { useEffect, useRef } from 'react';
import styles from './ai-statement.module.css';

const intro = {
  en: 'Not a generic tool with your logo on it. We train AI on your own data, run it inside your own environment, and put it to work where it saves you the most.',
  nl: 'Geen generieke tool met jouw logo erop. We trainen AI op je eigen data, draaien het in je eigen omgeving, en zetten het in waar het je het meest oplevert.',
};

// The statement about AI, with the robot next to it. Nothing else.
export const AiStatement = () => {
  const ref = useRef();
  const video = useRef();
  const close = useInViewport(ref, true, { rootMargin: '700px 0px 700px 0px' });
  // The film is only fetched and started while the page stands still.
  const near = useScrollRest(close);
  const visible = useInViewport(ref, false, { rootMargin: '0px 0px -10% 0px' });
  const s = useUi().home.ai;
  const locale = useLocale();

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (visible) el.play?.().catch(() => {});
    else el.pause?.();
  }, [visible, near]);

  return (
    <Section as="section" className={styles.section} aria-labelledby="ai-heading">
      <ThemeProvider theme="dark" data-invert className={styles.theme}>
        <div className={styles.panel} ref={ref} data-story-skip>
          <span className={styles.glow} aria-hidden />
          <div className={styles.lead}>
            <Text className={styles.kicker} size="s" as="p">
              {s.kicker}
            </Text>
            <Heading id="ai-heading" level={2} as="h2" className={styles.title}>
              <ScrollFill text={s.title} />
            </Heading>
            <Text size="l" as="p" className={styles.copy}>
              {intro[locale] || intro.nl}
            </Text>
            <Link href="/services/ai-assistants" className={styles.link}>
              {s.link}
            </Link>
          </div>
          <div className={styles.robot} aria-hidden>
            {/* The still shows from the start, the film takes over once it is there. */}
            <video
              ref={video}
              src={near ? '/agent/agent-2.mp4' : undefined}
              poster="/agent/agent-2.jpg"
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
        </div>
      </ThemeProvider>
    </Section>
  );
};
