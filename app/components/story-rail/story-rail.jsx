import { useLocation } from '@remix-run/react';
import { useEffect } from 'react';
import './story-rail.module.css';

const isStoryPage = pathname =>
  /^\/services\/[^/]+\/?$/.test(pathname) || /^\/advies\/?$/.test(pathname);

// Larger reading text on the service pages. It marks the opening statement of
// each part so it reads as a statement, and leaves everything else alone.
export const StoryRail = () => {
  const { pathname } = useLocation();
  const on = isStoryPage(pathname);

  useEffect(() => {
    if (!on) return undefined;
    const timer = setTimeout(() => {
      const main = document.querySelector('main');
      if (!main) return;
      const first = main.querySelector('section');
      main.querySelectorAll('p[data-size="xl"], p[data-size="l"]').forEach(el => {
        if (first?.contains(el) || el.closest('[data-story-skip]')) return;
        el.dataset.storyText = el.dataset.size === 'xl' ? 'big' : 'body';
      });
    }, 350);
    document.body.dataset.story = 'on';
    return () => {
      clearTimeout(timer);
      delete document.body.dataset.story;
    };
  }, [on, pathname]);

  return null;
};
