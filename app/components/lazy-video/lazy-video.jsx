import { useEffect, useRef, useState } from 'react';
import { classes } from '~/utils/style';

// Every video that is on screen or close to it.
const inView = new Set();

// A film that is close keeps running, also while the page scrolls, so it is
// already moving when it comes into view and never stops in sight.
const sync = () => {
  inView.forEach(element => element.play?.().catch(() => {}));
};

// Plays a background video while it is on screen or close to it, and does
// not fetch a byte before that.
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
          if (entry.isIntersecting) {
            inView.add(element);
            element.play?.().catch(() => {});
          } else {
            inView.delete(element);
            element.pause?.();
          }
        }
      },
      // It only stops once it is well out of sight.
      { rootMargin: '600px 0px' }
    );

    loader.observe(element);
    player.observe(element);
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
