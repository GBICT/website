import { useEffect, useRef, useState } from 'react';
import { classes } from '~/utils/style';

// Plays a background video only while it is on screen, and does not fetch a
// byte before that. Four autoplaying videos on one page was enough to make
// the whole site stutter: every one of them was being downloaded and decoded
// at the same time, next to the WebGL sphere.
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
    if (!element) return;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLoad(true);
            element.play?.().catch(() => {});
          } else {
            element.pause?.();
          }
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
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
      poster={poster}
      preload={eager ? 'metadata' : 'none'}
      {...props}
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
};
