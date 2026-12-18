import { Heading } from '~/components/heading';
import { isPhone, playOnce } from '~/utils/play-once';
import { ScrollFill } from '~/components/scroll-fill';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useLocale } from '~/i18n';
import { useEffect, useRef } from 'react';
import styles from './stamp-scene.module.css';

const shared = {
  en: {
    chat: [
      {
        who: 'CS',
        role: 'Customer service',
        text: 'Which price agreement applies to this customer? I cannot find it.',
      },
      {
        who: 'PL',
        role: 'Planner',
        text: 'Who can take over the 10:00 appointment tomorrow?',
      },
    ],
    mail: 'My order 20418 has not arrived yet. Can I swap it for another size if it does not fit?',
    mailSign: 'Regards, a customer',
    mailAttach: 'Attachments (2)',
    barsTitle: 'Requests this week',
    tableTitle: 'Still open, week 51',
    tableHead: ['No.', 'About', 'Status'],
    tableRows: [
      ['4471', 'Webshop return', 'Open'],
      ['4472', 'Quote request', 'Open'],
      ['4473', 'Fault report', 'Waiting'],
    ],
  },
  nl: {
    chat: [
      {
        who: 'KS',
        role: 'Klantenservice',
        text: 'Welke prijsafspraak geldt voor deze klant? Ik kan hem niet vinden.',
      },
      {
        who: 'PL',
        role: 'Planner',
        text: 'Wie kan morgen de afspraak van 10:00 overnemen?',
      },
    ],
    mail: 'Mijn bestelling 20418 is nog niet binnen. Kan ik hem omruilen als de maat niet past?',
    mailSign: 'Groet, een klant',
    mailAttach: 'Bijlagen (2)',
    barsTitle: 'Aanvragen deze week',
    tableTitle: 'Nog open, week 51',
    tableHead: ['Nr.', 'Onderwerp', 'Status'],
    tableRows: [
      ['4471', 'Retour webshop', 'Open'],
      ['4472', 'Offerteaanvraag', 'Open'],
      ['4473', 'Storingsmelding', 'Wacht'],
    ],
  },
};

const variants = {
  home: {
    en: {
      title: 'Software that runs along with the work.',
      text: 'An agent that handles customer questions. A process that carries an order from intake to invoice. An application where your whole business comes together. We build each of them around how your business really works.',
      stamps: [
        { title: 'Agents', href: '/services/ai-agents-op-maat' },
        { title: 'Processes', href: '/services/business-automation' },
        { title: 'Software', href: '/services/custom-software' },
      ],
    },
    nl: {
      title: 'Software die meedraait in het werk.',
      text: 'Een agent die klantvragen afhandelt. Een proces dat een order van binnenkomst tot factuur doorzet. Een applicatie waarin je hele bedrijf samenkomt. We bouwen ze stuk voor stuk rond hoe jouw bedrijf echt werkt.',
      stamps: [
        { title: 'Agents', href: '/services/ai-agents-op-maat' },
        { title: 'Processen', href: '/services/business-automation' },
        { title: 'Software', href: '/services/custom-software' },
      ],
    },
  },
  agents: {
    en: {
      title: 'One agent per job, each with its own work.',
      text: 'The mail, the chat, the list on the wall and the system nobody trusts all end up with an agent that knows what to do with it. Whether you sell online, run a kitchen, send people on the road or bill by the hour.',
      stamps: [
        { title: 'Customer service' },
        { title: 'Order intake' },
        { title: 'Invoicing' },
      ],
    },
    nl: {
      title: 'Eén agent per taak, elk met zijn eigen werk.',
      text: 'De mail, de chat, het lijstje aan de muur en het systeem dat niemand vertrouwt komen terecht bij een agent die weet wat hij ermee moet. Of je nu online verkoopt, een keuken draait, mensen de weg op stuurt of uren factureert.',
      stamps: [
        { title: 'Klantenservice' },
        { title: 'Orderintake' },
        { title: 'Facturatie' },
      ],
    },
  },
};

const ArtArcs = () => (
  <svg
    viewBox="0 0 200 270"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
    focusable="false"
  >
    {[250, 215, 180, 145, 110, 75].map((r, index) => (
      <circle
        key={r}
        cx="215"
        cy="290"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="17"
        opacity={0.22 + index * 0.13}
      />
    ))}
  </svg>
);

const ArtWaves = () => (
  <svg
    viewBox="0 0 200 270"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
    focusable="false"
  >
    {Array.from({ length: 22 }, (_, index) => (
      <path
        key={`g${index}`}
        d={`M -10 ${150 + index * 2.6} C 40 ${105 + index * 2.6}, 90 ${
          205 + index * 1.2
        }, 210 ${128 + index * 2.6}`}
        fill="none"
        stroke="#6b6f76"
        strokeWidth="0.9"
        opacity="0.75"
      />
    ))}
    {Array.from({ length: 20 }, (_, index) => (
      <path
        key={`a${index}`}
        d={`M -10 ${196 + index * 2.4} C 50 ${226 + index * 1.4}, 110 ${
          120 + index * 2.4
        }, 210 ${186 + index * 2.4}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.9"
      />
    ))}
  </svg>
);

const ArtSquares = () => (
  <svg
    viewBox="0 0 200 270"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
    focusable="false"
  >
    {Array.from({ length: 15 }, (_, index) => {
      const inset = index * 5.4;
      return (
        <rect
          key={index}
          x={22 + inset * 0.95}
          y={92 + inset * 0.7}
          width={170 - inset * 1.55}
          height={160 - inset * 1.55}
          rx="3"
          fill={index === 14 ? '#050607' : 'none'}
          stroke="#c9ccd1"
          strokeWidth="0.8"
          opacity={0.9 - index * 0.035}
        />
      );
    })}
    <path d="M 24 90 H 72" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const art = [ArtArcs, ArtWaves, ArtSquares];

// Three stamps start as one stack with the loose work tucked behind them. As
// the stage scrolls into view the stamps fan out and the loose items slide
// out to the corners. One scroll listener writes a single CSS variable, the rest is CSS.
export const StampScene = ({ variant = 'home' }) => {
  const locale = useLocale();
  const s = shared[locale] || shared.nl;
  const c = (variants[variant] || variants.home)[locale] || variants[variant].nl;
  const ref = useRef();
  const id = `stamp-scene-${variant}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return undefined;
    }

    if (isPhone()) return playOnce(el, 1400);

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      const start = vh * 0.92;
      const end = vh / 2 - rect.height / 2;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Section as="section" className={styles.block} aria-labelledby={id}>
      <div className={styles.inner}>
        <Heading id={id} level={2} as="h2" className={styles.title}>
          <ScrollFill text={c.title} />
        </Heading>
        <Text size="l" as="p" className={styles.text}>
          {c.text}
        </Text>

        <div ref={ref} className={styles.stage}>
          <div className={styles.note} data-kind="chat" aria-hidden>
            {s.chat.map(line => (
              <div key={line.who} className={styles.chatLine}>
                <span className={styles.avatar} data-who={line.who}>
                  {line.who}
                </span>
                <p>
                  <strong>{line.role}</strong>
                  {line.text}
                </p>
              </div>
            ))}
          </div>

          <div className={styles.note} data-kind="mail" aria-hidden>
            <p>{s.mail}</p>
            <p>{s.mailSign}</p>
            <p className={styles.attach}>{s.mailAttach}</p>
          </div>

          <div className={styles.note} data-kind="bars" aria-hidden>
            <p className={styles.noteTitle}>{s.barsTitle}</p>
            {[62, 78, 46, 70].map((width, index) => (
              <span
                key={width}
                className={styles.bar}
                data-tone={index}
                style={{ width: `${width}%` }}
              />
            ))}
          </div>

          <div className={styles.note} data-kind="table" aria-hidden>
            <p className={styles.noteTitle}>{s.tableTitle}</p>
            <div className={styles.table}>
              {s.tableHead.map(head => (
                <span key={head} className={styles.th}>
                  {head}
                </span>
              ))}
              {s.tableRows.flat().map((cell, index) => (
                <span key={`${cell}-${index}`}>{cell}</span>
              ))}
            </div>
          </div>

          <ul className={styles.stamps}>
            {c.stamps.map((stamp, index) => {
              const Art = art[index];
              const body = (
                <span className={styles.stampFace} data-tone={index}>
                  <span className={styles.stampTitle}>{stamp.title}</span>
                  <Art />
                </span>
              );
              return (
                <li key={stamp.title} className={styles.stamp} data-pos={index}>
                  {stamp.href ? (
                    <Link href={stamp.href} className={styles.stampLink}>
                      {body}
                    </Link>
                  ) : (
                    <span className={styles.stampLink}>{body}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
};
