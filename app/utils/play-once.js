// On a phone an effect that follows the scroll position always runs a little
// behind the finger, which looks like stutter. There it plays once, on its own
// clock, when the element comes into view.
export const isPhone = () =>
  window.matchMedia('(max-width: 696px), (max-height: 696px)').matches;

export function playOnce(el, duration = 900) {
  let frame = 0;
  const io = new IntersectionObserver(
    entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      io.disconnect();
      const begin = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - begin) / duration);
        el.style.setProperty('--p', t.toFixed(3));
        frame = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    },
    { rootMargin: '0px 0px -12% 0px' }
  );
  io.observe(el);
  return () => {
    io.disconnect();
    if (frame) cancelAnimationFrame(frame);
  };
}
