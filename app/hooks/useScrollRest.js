import { useEffect, useState } from 'react';

// Turns true once `ready` is true and the page has stopped scrolling. Heavy
// things (a video, a 3D scene) start on that moment, so a phone never has to
// set them up in the middle of a scroll. Stays true afterwards.
export function useScrollRest(ready, delay = 180) {
  const [rest, setRest] = useState(false);

  useEffect(() => {
    if (!ready || rest) return;
    let timer = setTimeout(() => setRest(true), delay);
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setRest(true), delay);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ready, rest, delay]);

  return rest;
}
