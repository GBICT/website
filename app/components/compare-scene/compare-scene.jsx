import { Heading } from '~/components/heading';
import { useInViewport } from '~/hooks';
import { useLocale } from '~/i18n';
import { useEffect, useRef, useState } from 'react';
import styles from './compare-scene.module.css';

const copy = {
  en: {
    tabs: { before: 'How it goes today', after: 'Once it runs' },
    tag: 'Example',
    task: 'Request from a customer',
    sub: 'Customer 20418, by mail',
    waiting: 'Waiting',
    rows: [
      'Request read',
      'Customer and order looked up',
      'Agreement and price checked',
      'Reply written',
      'System updated',
    ],
    before: {
      who: ['Employee', 'Employee', 'Asked a colleague', 'Employee', 'Employee'],
      when: ['09:41', '10:20', '13:05', '15:30', 'Next day'],
      stats: [
        { label: 'Lead time', value: 'More than a day' },
        { label: 'People involved', value: '3' },
      ],
    },
    after: {
      who: ['Agent', 'Agent', 'Agent', 'Agent, colleague approves', 'Agent'],
      when: ['09:41', '09:41', '09:42', '09:49', '09:49'],
      stats: [
        { label: 'Lead time', value: '8 minutes' },
        { label: 'People involved', value: '1, for approval' },
      ],
    },
  },
  nl: {
    tabs: { before: 'Hoe het nu gaat', after: 'Als het draait' },
    tag: 'Voorbeeld',
    task: 'Aanvraag van een klant',
    sub: 'Klant 20418, per mail',
    waiting: 'Wacht',
    rows: [
      'Aanvraag gelezen',
      'Klant en order opgezocht',
      'Afspraak en prijs gecontroleerd',
      'Antwoord geschreven',
      'Systeem bijgewerkt',
    ],
    before: {
      who: ['Medewerker', 'Medewerker', 'Collega gevraagd', 'Medewerker', 'Medewerker'],
      when: ['09:41', '10:20', '13:05', '15:30', 'Volgende dag'],
      stats: [
        { label: 'Doorlooptijd', value: 'Ruim een dag' },
        { label: 'Mensen ermee bezig', value: '3' },
      ],
    },
    after: {
      who: ['Agent', 'Agent', 'Agent', 'Agent, collega geeft akkoord', 'Agent'],
      when: ['09:41', '09:41', '09:42', '09:49', '09:49'],
      stats: [
        { label: 'Doorlooptijd', value: '8 minuten' },
        { label: 'Mensen ermee bezig', value: '1, voor akkoord' },
      ],
    },
  },
};

const ROWS = 5;
// How long each row takes to tick off: slow today, fast once it runs.
const pace = { before: 780, after: 260 };
const hold = { before: 2200, after: 4800 };

const revealOptions = { rootMargin: '0px 0px -25% 0px' };

// One card that plays the same task twice: first the way it goes today, then
// the way it goes once an agent does it. The lists next to it follow along.
export const CompareScene = ({ compare, labels }) => {
  const c = copy[useLocale()] || copy.nl;
  const ref = useRef();
  const visible = useInViewport(ref, false, revealOptions);
  const [tone, setTone] = useState('before');
  const [done, setDone] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!visible) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(ROWS);
      return undefined;
    }

    if (done < ROWS) {
      const timer = setTimeout(() => setDone(value => value + 1), pace[tone]);
      return () => clearTimeout(timer);
    }

    if (!auto) return undefined;
    const timer = setTimeout(() => {
      setTone(value => (value === 'before' ? 'after' : 'before'));
      setDone(0);
    }, hold[tone]);
    return () => clearTimeout(timer);
  }, [visible, done, tone, auto]);

  const pick = next => {
    setAuto(false);
    setTone(next);
    setDone(0);
  };

  const side = c[tone];
  const list = tone === 'before' ? compare.before : compare.after;

  return (
    <div ref={ref} className={styles.scene} data-tone={tone}>
      <div className={styles.cardCol}>
        <div className={styles.tabs} role="tablist">
          {['before', 'after'].map(key => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tone === key}
              className={styles.tab}
              data-on={tone === key}
              onClick={() => pick(key)}
            >
              {c.tabs[key]}
            </button>
          ))}
          <span className={styles.tabGlider} />
        </div>

        <div className={styles.card}>
          <header className={styles.cardHead}>
            <div>
              <p className={styles.task}>{c.task}</p>
              <p className={styles.sub}>{c.sub}</p>
            </div>
            <span className={styles.tag}>{c.tag}</span>
          </header>
          <ol className={styles.rows}>
            {c.rows.map((row, index) => {
              const isDone = index < done;
              return (
                <li
                  key={row}
                  className={styles.row}
                  data-done={isDone}
                  data-now={index === done}
                >
                  <span className={styles.mark} />
                  <span className={styles.rowBody}>
                    <strong>{row}</strong>
                    <em>{side.who[index]}</em>
                  </span>
                  <span className={styles.when}>
                    {isDone ? side.when[index] : c.waiting}
                  </span>
                </li>
              );
            })}
          </ol>
          <footer className={styles.stats} data-shown={done >= ROWS}>
            {side.stats.map(stat => (
              <div key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </footer>
        </div>
      </div>

      <div className={styles.listCol} key={tone}>
        <Heading level={5} as="h3" className={styles.listTitle}>
          {tone === 'before' ? labels.today : labels.after}
        </Heading>
        <ul className={styles.list}>
          {list.map((item, index) => (
            <li key={item} className={styles.listItem} style={{ '--i': index }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
