import { useEffect, useRef, useState } from 'react';
import { classes } from '~/utils/style';

// Every video on the page that is in view, with how much of it is visible.
const inView = new Map();

// Every film that is in view plays, on a phone and on a larger screen.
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
  // A phone keeps its films running, also in the middle of a swipe.
  if (scrolling && window.innerWidth >= 700) return;
  // Every film that is at least a fifth in view plays, all at the same time.
  inView.forEach((ratio, element) => {
    if (ratio > 0.2) element.play?.().catch(() => {});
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
          // The films are light now, so they are fetched well ahead and are
          // ready to play the moment they come into view.
          setLoad(true);
          loader.disconnect();
        }
      },
      { rootMargin: '1200px 0px' }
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
      { threshold: [0, 0.2, 0.5, 0.9] }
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
      preload={eager ? 'metadata' : load ? 'auto' : 'none'}
      onLoadedData={sync}
      {...props}
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
};
