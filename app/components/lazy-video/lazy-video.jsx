import { useEffect, useRef, useState } from 'react';
import { classes } from '~/utils/style';

// Every video on the page that is in view, with how much of it is visible.
const inView = new Map();

// Decoding video is the heaviest thing a page does while scrolling. A phone
// plays one video at a time, the one that is most in view. A larger screen
// plays every video that is at least a third visible.
let scrolling = false;
let idle = 0;
let listening = false;
// Videos that have come close but still have to be fetched. Starting a video
// costs a phone a visible stutter, so that waits until the page is at rest.
const waiting = new Set();

const flush = () => {
  waiting.forEach(start => start());
  waiting.clear();
};

const sync = () => {
  if (scrolling) return;
  const single = window.innerWidth < 700;
  let best = null;
  let bestRatio = 0;
  inView.forEach((ratio, element) => {
    if (ratio > bestRatio) {
      best = element;
      bestRatio = ratio;
    }
  });
  inView.forEach((ratio, element) => {
    const play = single ? element === best && ratio > 0.3 : ratio > 0.3;
    if (play) element.play?.().catch(() => {});
    else element.pause?.();
  });
};

// On a large screen the videos hold still while the page scrolls, so every
// frame goes to the scroll itself. A phone plays one video at most, and
// stopping and restarting it with every swipe costs more than it saves, so
// there it simply keeps playing.
const onScroll = () => {
  if (!scrolling) {
    scrolling = true;
    if (window.innerWidth >= 700) {
      inView.forEach((ratio, element) => element.pause?.());
    }
  }
  clearTimeout(idle);
  idle = setTimeout(() => {
    scrolling = false;
    flush();
    sync();
  }, 160);
};

// Plays a background video only while it is on screen, and does not fetch a
// byte before that.
export const LazyVideo = ({ src, className, poster, eager, ...props }) => {
  const ref = useRef();
  const [load, setLoad] = useState(false);

  // A hero video is on screen from the first paint, so waiting for the
  // observer would show an empty box for a moment.
  useEffect(() => {
    if (eager) setLoad(true);
  }, [eager]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    // Fetch a little before it arrives.
    const loader = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          const start = () => setLoad(true);
          if (scrolling) waiting.add(start);
          else start();
          loader.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );

    const player = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.set(element, entry.intersectionRatio);
          else {
            inView.delete(element);
            element.pause?.();
          }
        }
        sync();
      },
      { threshold: [0, 0.3, 0.6, 0.9] }
    );

    loader.observe(element);
    player.observe(element);
    if (!listening) {
      listening = true;
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    return () => {
      loader.disconnect();
      player.disconnect();
      inView.delete(element);
    };
  }, []);

  return (
    <video
      ref={element => {
        ref.current = element;
        if (element) element.muted = true;
      }}
      className={classes(className)}
      loop
      muted
      playsInline
      // A still of the first frame stands in until the film is there, so the
      // box is never black.
      poster={poster ?? (src?.startsWith('/') ? src.replace(/\.mp4$/, '.jpg') : undefined)}
      preload={eager ? 'metadata' : 'none'}
      onLoadedData={sync}
      {...props}
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
};
