import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useLocale } from '~/i18n';
import styles from './service-depth.module.css';

const labels = {
  en: {
    compare: 'The difference',
    today: 'How it goes today',
    after: 'How it goes once it runs',
    uses: 'What you use it for',
    steps: 'How we build it',
    note: 'Worth knowing',
  },
  nl: {
    compare: 'Het verschil',
    today: 'Hoe het nu gaat',
    after: 'Hoe het gaat als het draait',
    uses: 'Waar je het voor gebruikt',
    steps: 'Hoe we het bouwen',
    note: 'Goed om te weten',
  },
};

// The depth blocks under a service page: the before and after, what people
// actually use it for, how we build it, and what to watch out for. Same data
// shape for every service, so one page reads like the next.
export const ServiceDepth = ({ depth }) => {
  const l = labels[useLocale()] || labels.nl;
  if (!depth) return null;

  const { compare, uses, steps, notes } = depth;

  return (
    <>
      {compare && (
        <Section as="section" className={styles.block} aria-labelledby="depth-compare">
          <div className={styles.inner}>
            <Text className={styles.label} size="s" as="p">
              {l.compare}
            </Text>
            <Heading id="depth-compare" level={3} as="h2" className={styles.title}>
              {compare.title}
            </Heading>
            <Text size="l" as="p" className={styles.lead}>
              {compare.lead}
            </Text>
            <div className={styles.columns}>
              <div className={styles.column} data-tone="before">
                <Heading level={5} as="h3" className={styles.columnTitle}>
                  {l.today}
                </Heading>
                <ul className={styles.list}>
                  {compare.before.map(item => (
                    <li key={item} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.column} data-tone="after">
                <Heading level={5} as="h3" className={styles.columnTitle}>
                  {l.after}
                </Heading>
                <ul className={styles.list}>
                  {compare.after.map(item => (
                    <li key={item} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      )}

      {uses?.items?.length > 0 && (
        <Section as="section" className={styles.block} aria-labelledby="depth-uses">
          <div className={styles.inner}>
            <Text className={styles.label} size="s" as="p">
              {l.uses}
            </Text>
            <Heading id="depth-uses" level={3} as="h2" className={styles.title}>
              {uses.title}
            </Heading>
            <Text size="l" as="p" className={styles.lead}>
              {uses.lead}
            </Text>
            <div className={styles.cards}>
              {uses.items.map(item => (
                <article key={item.title} className={styles.card}>
                  <Heading level={5} as="h3" className={styles.cardTitle}>
                    {item.title}
                  </Heading>
                  <Text size="m" as="p" className={styles.cardText}>
                    {item.text}
                  </Text>
                </article>
              ))}
            </div>
          </div>
        </Section>
      )}

      {steps?.items?.length > 0 && (
        <Section as="section" className={styles.block} aria-labelledby="depth-steps">
          <div className={styles.inner}>
            <Text className={styles.label} size="s" as="p">
              {l.steps}
            </Text>
            <Heading id="depth-steps" level={3} as="h2" className={styles.title}>
              {steps.title}
            </Heading>
            <Text size="l" as="p" className={styles.lead}>
              {steps.lead}
            </Text>
            <ol className={styles.steps}>
              {steps.items.map((item, index) => (
                <li key={item.title} className={styles.step}>
                  <span className={styles.stepNum} aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <Heading level={5} as="h3" className={styles.stepTitle}>
                      {item.title}
                    </Heading>
                    <Text size="m" as="p" className={styles.stepText}>
                      {item.text}
                    </Text>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      )}

      {notes?.items?.length > 0 && (
        <Section as="section" className={styles.block} aria-labelledby="depth-notes">
          <div className={styles.inner}>
            <Text className={styles.label} size="s" as="p">
              {l.note}
            </Text>
            <Heading id="depth-notes" level={3} as="h2" className={styles.title}>
              {notes.title}
            </Heading>
            <div className={styles.notes}>
              {notes.items.map(item => (
                <div key={item.title} className={styles.note}>
                  <Heading level={5} as="h3" className={styles.noteTitle}>
                    {item.title}
                  </Heading>
                  <Text size="m" as="p" className={styles.noteText}>
                    {item.text}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  );
};
