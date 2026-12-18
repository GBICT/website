import { useEffect, useRef } from 'react';
import { isPhone, playOnce } from '~/utils/play-once';
import styles from './compare-shift.module.css';

// Before and after as pairs in one panel. While you scroll, each line on the
// left is crossed off, a line runs across and the answer on the right lights
// up. The scroll position goes into one CSS variable, the rest is CSS.
export const CompareShift = ({ compare, labels }) => {
  const ref = useRef();
  const rows = compare.before.map((before, index) => ({
    before,
    after: compare.after[index],
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return undefined;
    }

    if (isPhone()) return playOnce(el, 2200);

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      const p = (vh * 0.78 - rect.top) / (rect.height + vh * 0.12);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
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
    <div ref={ref} className={styles.panel} style={{ '--n': rows.length }}>
      <span className={styles.wash} aria-hidden />
      <div className={styles.heads}>
        <h3 className={styles.head}>{labels.today}</h3>
        <span aria-hidden />
        <h3 className={styles.head} data-tone="after">
          {labels.after}
        </h3>
      </div>
      <ol className={styles.rows}>
        {rows.map((row, index) => (
          <li key={row.before} className={styles.row} style={{ '--i': index }}>
            <p className={styles.before}>
              <span className={styles.strike}>{row.before}</span>
            </p>
            <span className={styles.link} aria-hidden>
              <span className={styles.line} />
              <span className={styles.dot} />
            </span>
            <p className={styles.after}>
              <svg className={styles.check} viewBox="0 0 20 20" aria-hidden focusable="false">
                <circle cx="10" cy="10" r="9" />
                <path d="M5.8 10.4 8.7 13.2 14.3 7.3" pathLength="1" />
              </svg>
              <span>{row.after}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};
