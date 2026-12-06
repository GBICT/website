import { Input } from '~/components/input';
import { useFormInput } from '~/hooks';
import { useUi } from '~/i18n';
import { useSearchParams } from '@remix-run/react';
import { useEffect, useState } from 'react';
import styles from './contact-form.module.css';

export const SERVICE_OPTIONS = [
  'Business advice',
  'Software or app',
  'Automation',
  'AI',
  'Website',
];

// The shared field set for both contact forms (the homepage section and the
// /contact page), so they can never drift apart. The <Form> wrapper, submit
// button and success state stay with the caller.
export const ContactFields = ({ errors }) => {
  const firstName = useFormInput('');
  const lastName = useFormInput('');
  const email = useFormInput('');
  const phone = useFormInput('');
  const company = useFormInput('');
  // Set in the browser only: the server drops forms sent without it or within
  // a few seconds of loading, which is how most spam bots behave.
  const [startedAt, setStartedAt] = useState('');
  useEffect(() => setStartedAt(String(Date.now())), []);
  const message = useFormInput('');
  const t = useUi().contactPage.form;
  // The booking buttons on the advice page link to /contact?dienst=advies, so
  // the advice option arrives already ticked.
  const [searchParams] = useSearchParams();
  const wantsAdvice = searchParams.get('dienst') === 'advies';

  return (
    <div className={styles.fields}>
      {/* Honeypot: bots fill this in, people never see it. The action treats a
          filled value as a bot and silently drops the submission. */}
      <div className={styles.botField} aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="name" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className={styles.row}>
        <Input
          required
          className={styles.field}
          label={t.firstName}
          name="firstName"
          maxLength={100}
          error={errors?.firstName}
          {...firstName}
        />
        <Input
          required
          className={styles.field}
          label={t.lastName}
          name="lastName"
          maxLength={100}
          error={errors?.lastName}
          {...lastName}
        />
      </div>

      <Input
        required
        className={styles.field}
        type="email"
        label={t.email}
        name="email"
        autoComplete="email"
        maxLength={512}
        error={errors?.email}
        {...email}
      />

      <Input
        required
        className={styles.field}
        label={t.company}
        name="company"
        autoComplete="organization"
        maxLength={150}
        error={errors?.company}
        {...company}
      />

      <Input
        className={styles.field}
        type="tel"
        label={t.phone}
        name="phone"
        autoComplete="tel"
        maxLength={40}
        error={errors?.phone}
        {...phone}
      />

      <fieldset className={styles.services}>
        <legend className={styles.servicesLegend}>{t.sizeLegend}</legend>
        <div className={styles.serviceOptions}>
          {t.sizes.map(option => (
            <label key={option} className={styles.serviceOption}>
              <input
                type="radio"
                name="size"
                required
                value={option}
                className={styles.serviceCheckbox}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      {errors?.size && (
          <p className={styles.fieldError} role="alert">
            {errors.size}
          </p>
        )}
      </fieldset>

      <fieldset className={styles.services}>
        <legend className={styles.servicesLegend}>{t.roleLegend}</legend>
        <div className={styles.serviceOptions}>
          {t.roles.map(option => (
            <label key={option} className={styles.serviceOption}>
              <input
                type="radio"
                name="role"
                required
                value={option}
                className={styles.serviceCheckbox}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      {errors?.role && (
          <p className={styles.fieldError} role="alert">
            {errors.role}
          </p>
        )}
      </fieldset>

      <fieldset className={styles.services}>
        <legend className={styles.servicesLegend}>{t.servicesLegend}</legend>
        <div className={styles.serviceOptions}>
          {t.services.map(option => (
            <label key={option} className={styles.serviceOption}>
              <input
                type="checkbox"
                name="services"
                value={option}
                defaultChecked={wantsAdvice && option === t.adviceOption}
                className={styles.serviceCheckbox}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Input
        multiline
        className={styles.field}
        label={t.message}
        name="message"
        maxLength={4096}
        {...message}
      />
    </div>
  );
};
