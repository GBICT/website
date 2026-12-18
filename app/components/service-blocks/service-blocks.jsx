import { CountUp } from '~/components/count-up/count-up';
import { Heading } from '~/components/heading';
import { ScrollFill } from '~/components/scroll-fill';
import { Section } from '~/components/section';
import { useInViewport } from '~/hooks';
import { useLocale } from '~/i18n';
import { getService } from '~/services-data';
import { useRef } from 'react';
import { blocks } from './data';
import styles from './service-blocks.module.css';

const ui = {
  nl: { kicker: 'In het kort', title: 'Wat je van ons krijgt.' },
  en: { kicker: 'In short', title: 'What you get from us.' },
};

const options = { rootMargin: '0px 0px -14% 0px' };

const Reveal = ({ as: Component = 'div', className, children, ...rest }) => {
  const ref = useRef();
  const visible = useInViewport(ref, true, options);
  return (
    <Component ref={ref} className={className} data-visible={visible} {...rest}>
      {children}
    </Component>
  );
};

// The service in blocks: two figures, the points as a table, and what it
// consists of as groups of chips.
export const ServiceBlocks = ({ slug }) => {
  const locale = useLocale();
  const service = getService(slug, locale);
  const data = blocks[slug]?.[locale] || blocks[slug]?.nl;
  const t = ui[locale] || ui.nl;
  if (!service || !data) return null;

  return (
    <Section as="section" className={styles.section} aria-labelledby={`blocks-${slug}`} data-story-skip>
      <div className={styles.inner}>
        <p className={styles.kicker}>{t.kicker}</p>
        <Heading id={`blocks-${slug}`} level={2} as="h2" className={styles.title}>
          <ScrollFill text={t.title} />
        </Heading>

        <div className={styles.stats}>
          {data.stats.map(([to, suffix, unit, text, chips], index) => (
            <Reveal
              key={unit}
              className={styles.stat}
              data-tone={index === 0 ? 'dark' : 'light'}
              style={{ '--i': index }}
            >
              <p className={styles.unit}>{unit}</p>
              <p className={styles.number}>
                <CountUp to={to} suffix={suffix} />
              </p>
              <p className={styles.statText}>{text}</p>
              <ul className={styles.chips}>
                {chips.map((chip, i) => (
                  <li key={chip} style={{ '--c': i }}>
                    {chip}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <dl className={styles.table}>
          {service.points.map((point, index) => (
            <Reveal key={point} className={styles.row}>
              <dt>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {data.labels[index] || ''}
              </dt>
              <dd>{point}</dd>
            </Reveal>
          ))}
        </dl>

        <div className={styles.groups}>
          {data.groups.map(([label, chips], index) => (
            <Reveal key={label} className={styles.group} style={{ '--i': index }}>
              <p className={styles.groupLabel}>{label}</p>
              <ul className={styles.chips}>
                {chips.map((chip, i) => (
                  <li key={chip} style={{ '--c': i }}>
                    {chip}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
};
