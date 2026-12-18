import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useInViewport } from '~/hooks';
import { useLocale } from '~/i18n';
import { useMemo, useRef, useState } from 'react';
import styles from './roadmap-visual.module.css';

const copy = {
  en: {
    label: 'What you walk away with',
    title: 'A roadmap you can read in one look.',
    lead: 'Every step in the order worth doing, when it goes live, and the hours it gives back each week. This is an example. Yours is built from what we measure in your own business.',
    panelTitle: 'AI roadmap',
    panelSub: 'What goes live when, and the hours per week it gives back',
    tag: 'Example',
    unit: 'hrs a week',
    total: 'back in total',
    perMonth: 'a month',
    saved: 'saved in total',
    period: 'Period',
    months6: '6 months',
    months12: '12 months',
    months24: '24 months',
    show: 'Show',
    hoursTab: 'Hours',
    costTab: 'Costs',
    rate: 'Cost per hour',
    month: 'Month',
    later: 'starts after month',
    liveIn: 'live in month',
    build: 'Build',
    live: 'Live',
    steps: [
      'Customer service agent',
      'Order intake and planning',
      'From job to invoice',
      'Company knowledge and reporting',
    ],
    note: 'Example figures. In your roadmap every number comes from your own hours, with the assumption written next to it.',
  },
  nl: {
    label: 'Waar je mee naar huis gaat',
    title: 'Een roadmap die je in één oogopslag leest.',
    lead: 'Elke stap in de volgorde die het waard is, wanneer hij live gaat en hoeveel uur per week hij teruggeeft. Dit is een voorbeeld. De jouwe bouwen we op wat we in je eigen bedrijf meten.',
    panelTitle: 'AI-roadmap',
    panelSub: 'Wat wanneer live gaat, en hoeveel uur per week het teruggeeft',
    tag: 'Voorbeeld',
    unit: 'uur per week',
    total: 'in totaal terug',
    perMonth: 'per maand',
    saved: 'in totaal bespaard',
    period: 'Periode',
    months6: '6 maanden',
    months12: '12 maanden',
    months24: '24 maanden',
    show: 'Toon',
    hoursTab: 'Uren',
    costTab: 'Kosten',
    rate: 'Kosten per uur',
    month: 'Maand',
    later: 'start na maand',
    liveIn: 'live in maand',
    build: 'Bouwen',
    live: 'Live',
    steps: [
      'Klantenservice-agent',
      'Orderintake en planning',
      'Van opdracht tot factuur',
      'Bedrijfskennis en rapportage',
    ],
    note: 'Voorbeeldcijfers. In jouw roadmap komt elk getal uit je eigen uren, met de aanname erbij.',
  },
};

// When each step starts being built and when it goes live, in months, plus the
// hours a week it gives back. Illustrative only.
const plan = [
  { start: 0, live: 1.5, hours: 38 },
  { start: 1.2, live: 4.8, hours: 52 },
  { start: 3.6, live: 7.8, hours: 34 },
  { start: 6.7, live: 10.2, hours: 20 },
];

const periods = [6, 12, 24];
const rates = [35, 45, 60];
const ticks = { 6: [2, 4, 6], 12: [3, 6, 9, 12], 24: [6, 12, 18, 24] };
const WEEKS_A_MONTH = 4.33;

const W = 1000;
const H = 240;
const BASE = 228;
const TOP = 34;

const revealOptions = { rootMargin: '0px 0px -18% 0px' };

const Segmented = ({ label, options, value, onChange }) => (
  <div className={styles.control}>
    <span className={styles.controlLabel}>{label}</span>
    <div className={styles.segmented} role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          className={styles.segment}
          data-on={option.value === value}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  </div>
);

export const RoadmapVisual = () => {
  const locale = useLocale();
  const c = copy[locale] || copy.nl;
  const ref = useRef();
  const visible = useInViewport(ref, true, revealOptions);
  const [active, setActive] = useState(null);
  const [period, setPeriod] = useState(12);
  const [unit, setUnit] = useState('hours');
  const [rate, setRate] = useState(45);

  const number = value =>
    Math.round(value).toLocaleString(locale === 'en' ? 'en-GB' : 'nl-NL');
  // Hours a week, or what those hours cost a month at the chosen rate.
  const amount = hours =>
    unit === 'hours'
      ? number(hours)
      : `€${number(Math.round((hours * WEEKS_A_MONTH * rate) / 100) * 100)}`;
  const unitLabel = unit === 'hours' ? c.unit : c.perMonth;

  const { points, line, area, total } = useMemo(() => {
    const all = plan.reduce((acc, step) => acc + step.hours, 0);
    let running = 0;
    const pts = [];
    plan.forEach((step, index) => {
      if (step.live > period) return;
      running += step.hours;
      pts.push({
        index,
        x: (step.live / period) * W,
        y: BASE - (running / all) * (BASE - TOP),
        value: running,
      });
    });

    // Each step is a soft rise that settles into a plateau, so the line reads
    // as "something went live here" and not as a forecast.
    let d = `M 0 ${BASE}`;
    let px = 0;
    let py = BASE;
    pts.forEach(pt => {
      const rise = Math.min(110, (pt.x - px) * 0.75);
      const from = pt.x - rise;
      d += ` L ${from.toFixed(1)} ${py.toFixed(1)}`;
      d += ` C ${(from + rise * 0.5).toFixed(1)} ${py.toFixed(1)}, ${(
        pt.x -
        rise * 0.45
      ).toFixed(1)} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      px = pt.x;
      py = pt.y;
    });
    d += ` L ${W} ${py.toFixed(1)}`;

    return {
      points: pts,
      line: d,
      area: `${d} L ${W} ${BASE} L 0 ${BASE} Z`,
      total: running,
    };
  }, [period]);

  // Everything saved over the whole period: each step counts from its go-live.
  const savedHours = plan.reduce(
    (acc, step) => acc + Math.max(0, period - step.live) * WEEKS_A_MONTH * step.hours,
    0
  );
  const saved =
    unit === 'hours'
      ? `${number(Math.round(savedHours / 10) * 10)} ${locale === 'en' ? 'hours' : 'uur'}`
      : `€${number(Math.round((savedHours * rate) / 1000) * 1000)}`;

  return (
    <Section as="section" className={styles.block} aria-labelledby="roadmap-visual-title">
      <div className={styles.inner}>
        <Text className={styles.label} size="s" as="p">
          {c.label}
        </Text>
        <Heading id="roadmap-visual-title" level={3} as="h2" className={styles.title}>
          {c.title}
        </Heading>
        <Text size="l" as="p" className={styles.lead}>
          {c.lead}
        </Text>

        <div
          ref={ref}
          className={styles.panel}
          data-visible={visible}
          data-active={active !== null}
        >
          <header className={styles.panelHead}>
            <div>
              <p className={styles.panelTitle}>{c.panelTitle}</p>
              <p className={styles.panelSub}>{c.panelSub}</p>
            </div>
            <span className={styles.tag}>{c.tag}</span>
          </header>

          <div className={styles.controls}>
            <Segmented
              label={c.period}
              value={period}
              onChange={setPeriod}
              options={periods.map(value => ({ value, label: c[`months${value}`] }))}
            />
            <Segmented
              label={c.show}
              value={unit}
              onChange={setUnit}
              options={[
                { value: 'hours', label: c.hoursTab },
                { value: 'cost', label: c.costTab },
              ]}
            />
            {unit === 'cost' && (
              <Segmented
                label={c.rate}
                value={rate}
                onChange={setRate}
                options={rates.map(value => ({ value, label: `€${value}` }))}
              />
            )}
          </div>

          <div className={styles.totals}>
            <div>
              <strong>{amount(total)}</strong>
              <span>
                {unitLabel} {c.total}
              </span>
            </div>
            <div>
              <strong>{saved}</strong>
              <span>
                {c.saved}, {c[`months${period}`]}
              </span>
            </div>
          </div>

          <div className={styles.chart} aria-hidden>
            <svg
              className={styles.svg}
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              focusable="false"
            >
              <defs>
                <linearGradient id="roadmap-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              {ticks[period].slice(0, -1).map(month => (
                <line
                  key={`${period}-${month}`}
                  className={styles.grid}
                  x1={(month / period) * W}
                  x2={(month / period) * W}
                  y1="0"
                  y2={BASE}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <line
                className={styles.baseline}
                x1="0"
                x2={W}
                y1={BASE}
                y2={BASE}
                vectorEffect="non-scaling-stroke"
              />
              <path className={styles.area} d={area} fill="url(#roadmap-fill)" />
              <path
                className={styles.line}
                d={line}
                pathLength="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {points.map(pt => (
              <span
                key={pt.index}
                className={styles.marker}
                data-on={active === pt.index}
                style={{
                  left: `${(pt.x / W) * 100}%`,
                  top: `${(pt.y / H) * 100}%`,
                  '--delay': `${300 + (pt.x / W) * 1500}ms`,
                }}
              >
                <span className={styles.markerValue}>{amount(pt.value)}</span>
                <span className={styles.markerDot} />
              </span>
            ))}
          </div>

          <ol className={styles.rows}>
            {plan.map((step, index) => {
              const start = Math.min(1, step.start / period);
              const live = Math.min(1, step.live / period);
              const isLive = step.live <= period;
              const started = step.start < period;
              return (
                <li
                  key={c.steps[index]}
                  className={styles.row}
                  data-on={active === index}
                  data-live={isLive}
                  data-started={started}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  style={{
                    '--start': `${(started ? start : 0) * 100}%`,
                    '--live': `${live * 100}%`,
                    '--delay': `${700 + index * 160}ms`,
                  }}
                >
                  <div className={styles.rowHead}>
                    <span className={styles.rowTitle}>{c.steps[index]}</span>
                    <span className={styles.rowValue}>
                      {isLive ? (
                        <>
                          +{amount(step.hours)} <span>{unitLabel}</span>
                        </>
                      ) : (
                        <span>
                          {started ? c.liveIn : c.later}{' '}
                          {Math.ceil(started ? step.live : period)}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className={styles.track}>
                    <span className={styles.build} />
                    <span className={styles.run} />
                    <span className={styles.dot} />
                  </div>
                </li>
              );
            })}
          </ol>

          <div className={styles.axis} aria-hidden>
            {ticks[period].map(month => (
              <span
                key={`${period}-${month}`}
                style={{ left: `${(month / period) * 100}%` }}
              >
                {c.month} {month}
              </span>
            ))}
          </div>

          <footer className={styles.panelFoot}>
            <span className={styles.legend}>
              <i data-kind="build" /> {c.build}
            </span>
            <span className={styles.legend}>
              <i data-kind="run" /> {c.live}
            </span>
            <span className={styles.note}>{c.note}</span>
          </footer>
        </div>
      </div>
    </Section>
  );
};
