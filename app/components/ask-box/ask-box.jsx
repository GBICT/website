import { useNavigate } from '@remix-run/react';
import { useState } from 'react';
import { Icon } from '~/components/icon';
import { useUi } from '~/i18n';
import styles from './ask-box.module.css';

// Lets a visitor say what they want fixed in their own words, straight from the
// hero, and carries that text into the contact form. No chat backend: the
// message lands in the same form and the same mailbox as every other request.
export const AskBox = () => {
  const ui = useUi();
  const navigate = useNavigate();
  const [value, setValue] = useState('');

  const go = text => {
    const question = (text || '').trim();
    navigate(question ? `/contact?vraag=${encodeURIComponent(question)}` : '/contact');
  };

  const handleSubmit = event => {
    event.preventDefault();
    go(value);
  };

  const chips = [ui.cta.chip1, ui.cta.chip2, ui.cta.chip3];

  return (
    <form className={styles.box} onSubmit={handleSubmit}>
      <label className={styles.title} htmlFor="ask-box-input">
        {ui.cta.askTitle}
      </label>
      <div className={styles.inputRow}>
        <input
          id="ask-box-input"
          className={styles.input}
          type="text"
          name="vraag"
          maxLength={300}
          autoComplete="off"
          placeholder={ui.cta.askPlaceholder}
          value={value}
          onChange={event => setValue(event.target.value)}
        />
        <button className={styles.submit} type="submit" aria-label={ui.cta.askSubmit}>
          <Icon className={styles.submitIcon} icon="arrow-right" />
        </button>
      </div>
      <div className={styles.chips}>
        {chips.map(chip => (
          <button key={chip} type="button" className={styles.chip} onClick={() => go(chip)}>
            {chip}
          </button>
        ))}
      </div>
      <p className={styles.hint}>{ui.cta.askHint}</p>
    </form>
  );
};
