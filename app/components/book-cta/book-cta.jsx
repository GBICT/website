import { Link as RouterLink, useLocation } from '@remix-run/react';
import { Icon } from '~/components/icon';
import { useUi } from '~/i18n';
import styles from './book-cta.module.css';

// A single, always-visible way to start a conversation. Fixed bottom right on
// every screen size, including phones, because that is the one place a visitor
// looks for it and the left nav rail has no room for a button.
export const BookCta = () => {
  const ui = useUi();
  const location = useLocation();

  // On the contact page itself the button would point at the page you are on.
  if (location.pathname.startsWith('/contact')) return null;

  return (
    <RouterLink
      prefetch="intent"
      to="/contact"
      className={styles.cta}
      aria-label={ui.cta.book}
    >
      <Icon className={styles.icon} icon="send" />
      <span className={styles.label}>{ui.cta.book}</span>
    </RouterLink>
  );
};
