import { forwardRef } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

// The GBICT mark itself, as supplied, kept as a plain image so the shape and
// the gradient stay exactly as they were designed, at every size.
export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  return (
    <img
      src="/gbict-logo.png"
      alt=""
      aria-hidden
      width="36"
      height="36"
      className={classes(styles.monogram, className)}
      ref={ref}
      {...props}
    />
  );
});
