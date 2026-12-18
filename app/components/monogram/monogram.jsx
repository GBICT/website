import { forwardRef } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

// The GBICT mark in the navigation bar. It replaced the template's drawn
// monogram, which was not our logo. The mark carries its own colours, so it
// stays the same in the light and dark theme.
export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  return (
    <img
      src="/gbict-logo.png"
      alt=""
      aria-hidden
      width="40"
      height="40"
      className={classes(styles.monogram, className)}
      ref={ref}
      {...props}
    />
  );
});
