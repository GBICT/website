import { useEffect, useRef } from 'react';
import { isPhone, playOnce } from '~/utils/play-once';
import styles from './scroll-fill.module.css';

// Text that fills in word by word while it scrolls through the screen. The
// scroll position goes into one CSS variable, each word works out its own
// opacity from that, so React never re-renders while scrolling.
export const ScrollFill = ({ text }) => {
  const ref = useRef();
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return undefined;
    }

    if (isPhone()) return playOnce(el, 900);

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const start = vh * 0.88;
      const end = vh * 0.42;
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
    <span ref={ref} className={styles.fill} style={{ '--n': words.length }}>
      <span className={styles.sr}>{text}</span>
      <span aria-hidden>
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className={styles.word} style={{ '--i': index }}>
            {word}{' '}
          </span>
        ))}
      </span>
    </span>
  );
};
