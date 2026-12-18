import { ScrollFill } from '~/components/scroll-fill';
import { Heading } from '~/components/heading';
import { Text } from '~/components/text';
import { useEffect, useRef, useState } from 'react';
import styles from './journey-scene.module.css';

const ROW = 60;
const LINE_W = 220;

// A list that stays on screen while you scroll. Each step of scrolling moves
// to the next item, and a line runs from that item to its explanation. On a
// phone the items slide in one by one, from right to left.
export const JourneyScene = ({ id, label, title, lead, items }) => {
  const ref = useRef();
  const [active, setActive] = useState(0);
  const count = items.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -rect.top / span));
      setActive(Math.floor(p * count));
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
  }, [count]);

  const jump = index => {
    const el = ref.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((index + 0.5) / count) * span, behavior: 'smooth' });
  };

  const target = ROW / 2;

  return (
    <section
      ref={ref}
      className={styles.wrap}
      style={{ '--count': count, '--row': `${ROW}px`, '--step': active }}
      aria-labelledby={id}
    >
      <div className={styles.sticky}>
        <div className={styles.inner}>
          {label && (
            <Text className={styles.label} size="s" as="p">
              {label}
            </Text>
          )}
          <Heading id={id} level={2} as="h2" className={styles.title}>
            <ScrollFill text={title} />
          </Heading>
          {lead && (
            <Text size="l" as="p" className={styles.lead}>
              {lead}
            </Text>
          )}

          <div className={styles.grid}>
            <ol className={styles.list}>
              {items.map((item, index) => (
                <li
                  key={item.name}
                  className={styles.item}
                  data-active={index === active}
                >
                  <button
                    type="button"
                    className={styles.name}
                    onClick={() => jump(index)}
                  >
                    {item.name}
                  </button>
                  <p className={styles.inlineText}>{item.text}</p>
                </li>
              ))}
            </ol>

            <svg
              className={styles.lines}
              viewBox={`0 0 ${LINE_W} ${count * ROW}`}
              preserveAspectRatio="none"
              aria-hidden
              focusable="false"
            >
              {items.map((item, index) => {
                const y = (index + 0.5) * ROW;
                return (
                  <path
                    key={item.name}
                    className={styles.path}
                    data-active={index === active}
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                    d={`M 0 ${y} C ${LINE_W * 0.55} ${y}, ${
                      LINE_W * 0.45
                    } ${target}, ${LINE_W} ${target}`}
                  />
                );
              })}
            </svg>

            <div className={styles.panel} aria-live="polite">
              <p className={styles.count}>
                {String(active + 1).padStart(2, '0')}
                <span> / {String(count).padStart(2, '0')}</span>
              </p>
              <div className={styles.texts}>
                {items.map((item, index) => (
                  <p
                    key={item.name}
                    className={styles.panelText}
                    data-active={index === active}
                  >
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
