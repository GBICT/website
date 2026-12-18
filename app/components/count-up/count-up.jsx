import { useInViewport } from '~/hooks';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DURATION = 1600;
const options = { rootMargin: '0px 0px -10% 0px' };

// A headline figure that counts up to its target the first time it scrolls into
// view.
//
// The server render and the first client render both show the final number, so
// search engines and visitors without JavaScript read "12 weeks", not "0 weeks".
// After hydration the number is reset to zero only when the figure is still off
// screen, which is where the animation is worth having. A figure that is already
// in view on load simply stays on its final value.
export const CountUp = ({ to, prefix = '', suffix = '', className }) => {
  const ref = useRef();
  const active = useInViewport(ref, true, options);
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);
  const armed = useRef(false);

  useEffect(() => {
    if (reduceMotion) return;
    if (active) return;
    armed.current = true;
    setValue(0);
    // Runs once, right after hydration, before the figure has been scrolled to.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!active || !armed.current) return;
    if (reduceMotion) {
      setValue(to);
      return;
    }
    let frame = 0;
    let start = null;
    const tick = now => {
      if (start === null) start = now;
      const progress = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduceMotion, to]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
};
