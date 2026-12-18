import { Heading } from '~/components/heading';
import { ScrollFill } from '~/components/scroll-fill';
import { Text } from '~/components/text';
import { useUi } from '~/i18n';
import { isPhone } from '~/utils/play-once';
import { useEffect, useRef, useState } from 'react';
import styles from './profile.module.css';

// One painting per step, in the order of the steps.
const art = ['analyse', 'ontwerp', 'prijs', 'ontwikkeling', 'oplevering', 'continuiteit'];

// How we work, as a row of painted cards. The section stays on screen while
// you scroll and the row moves sideways. On a phone the steps slide in one by one, from right to left.
export const Profile = ({ id, visible, sectionRef }) => {
  const titleId = `${id}-title`;
  const s = useUi().home.steps;
  const total = s.items.length;
  const viewportRef = useRef();
  const trackRef = useRef();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!el || !viewport || !track) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      // A wide but low screen shows the steps below each other.
      const narrow = window.matchMedia('(max-width: 696px)').matches;
      if (!narrow && isPhone()) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / span));
      // On a phone the row does not follow the finger. Scrolling picks the
      // step, and the row slides to it in one movement of its own.
      if (narrow) {
        setActive(Math.round(p * (total - 1)));
        return;
      }
      const shift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      el.style.setProperty('--p', p.toFixed(4));
      el.style.setProperty('--shift', `${shift}px`);
      setActive(Math.round(p * (total - 1)));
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
  }, [sectionRef, total]);

  return (
    <section
      className={styles.wrap}
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      style={{ '--count': total, '--step': active }}
      data-visible={visible}
    >
      <div className={styles.sticky}>
        <div className={styles.head}>
          <div>
            <Text className={styles.kicker} size="s" as="p">
              {s.kicker}
            </Text>
            <Heading className={styles.title} level={2} as="h2" id={titleId}>
              <ScrollFill text={s.title} />
            </Heading>
          </div>
          <div className={styles.meter} aria-hidden>
            <span className={styles.meterNow}>{String(active + 1).padStart(2, '0')}</span>
            <span className={styles.meterBar}>
              <span className={styles.meterFill} />
            </span>
            <span>{String(total).padStart(2, '0')}</span>
          </div>
        </div>

        <div className={styles.viewport} ref={viewportRef}>
          <ol className={styles.track} ref={trackRef}>
            {s.items.map((step, index) => (
              <li
                key={step.label}
                className={styles.card}
                data-now={index === active}
                style={{ '--i': index, '--c': index / (total - 1) }}
              >
                <div className={styles.art}>
                  <img
                    src={`/werkwijze/${art[index]}.jpg`}
                    alt=""
                    width="720"
                    height="900"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className={styles.rule} aria-hidden>
                  <span className={styles.ruleFill} />
                </span>
                <div className={styles.cardHead}>
                  <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
                  <Heading level={5} as="h3" className={styles.label}>
                    {step.label}
                  </Heading>
                </div>
                <p className={styles.text}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
