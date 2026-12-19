import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { ContactFields } from '~/components/contact-form';
import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { cssProps, msToNum, numToMs } from '~/utils/style';
import { useLeadEvent } from '~/utils/track';
import { useUi } from '~/i18n';
import { Form, useActionData, useNavigation } from '@remix-run/react';
import { baseMeta } from '~/utils/meta';
import styles from './contact.module.css';
import { json } from '@remix-run/cloudflare';
import { checkHuman, checkLead } from '~/utils/lead-filter';

export const meta = () => {
  return baseMeta({
    title: 'Contact: bespreek je project of proces',
    description:
      'Neem contact op met GBICT in Almere over software op maat, procesautomatisering, koppelingen of AI. Vertel wat je wilt verbeteren en we nemen contact met je op.',
  });
};

const MAX_EMAIL_LENGTH = 512;

const FROM_EMAIL = 'info@gbict.nl';  // Hardcoded FROM_EMAIL address

export async function action({ request, context }) {
  // Never inline this key: the repository is public. It lives as an encrypted
  // secret on the Cloudflare Pages project and is read at request time.
  // BREVO_WEBSITE_KEY is a separate key just for this form, so the main Brevo
  // key never has to change. The old variable stays as a fallback.
  const env = context.cloudflare.env;
  const brevoApiKey = env.BREVO_WEBSITE_KEY || env.BREVO_API_KEY;
  const fromEmail = FROM_EMAIL;

  if (!brevoApiKey || !fromEmail) {
    console.error('Missing Brevo API key or FROM_EMAIL');
    return json({ errors: { credentials: 'Brevo API key or FROM_EMAIL not set correctly.' } }, { status: 500 });
  }

  try {
    const formData = await request.formData();
    const get = key => String(formData.get(key) || '').trim();
    const fields = {
      honeypot: get('name'),
      startedAt: get('startedAt'),
      firstName: get('firstName').slice(0, 100),
      lastName: get('lastName').slice(0, 100),
      email: get('email').slice(0, MAX_EMAIL_LENGTH),
      company: get('company').slice(0, 150),
      size: get('size').slice(0, 40),
      role: get('role').slice(0, 40),
      phone: get('phone').slice(0, 40),
      message: get('message').slice(0, 4096),
    };
    const services = formData.getAll('services').map(String).slice(0, 10);

    const verdict = await checkLead(fields);
    if (verdict.spam) {
      // Looks like a success to the sender, nothing reaches the inbox.
      console.log('Contact form dropped:', verdict.reason);
      return json({ success: true });
    }
    const human = await checkHuman(
      get('cf-turnstile-response'),
      context.cloudflare.env.TURNSTILE_SECRET,
      request.headers.get('CF-Connecting-IP')
    );
    if (!human || verdict.errors) {
      const errors = { ...(verdict.errors || {}) };
      if (!human) errors.human = 'De controle of je een mens bent is niet gelukt. Probeer het opnieuw.';
      return json({ errors }, { status: 400 });
    }

    const { firstName, lastName, email, company, size, role, phone, message } = fields;
    const fullName = `${firstName} ${lastName}`.trim();
    const emailPayload = {
      sender: { email: fromEmail, name: 'GBICT-website' },
      to: [{ email: 'info@gbict.nl' }],
      replyTo: { email },
      subject: `${
        services.some(s => s === 'Bedrijfsadvies' || s === 'Business advice')
          ? 'Adviesgesprek'
          : 'Aanvraag'
      }: ${company} (${size}, ${role})`,
      textContent:
        `Bedrijf: ${company}\n` +
        `Medewerkers: ${size}\n` +
        `Rol: ${role}\n` +
        `Name: ${fullName}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone || '—'}\n` +
        `Services: ${services.length ? services.join(', ') : '—'}\n\n` +
        `${message || '(no message)'}`,
    };

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': brevoApiKey,
      },
      body: JSON.stringify(emailPayload),
    });

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      console.error('Brevo send failed', response.status, detail);
      return json(
        { errors: { server: 'There was an error sending your email. Please try again later.' } },
        { status: 500 }
      );
    }

    return json({ success: true });
  } catch (error) {
    console.error('Error in action handler:', error);
    return json({ errors: { server: 'There was an error sending your email. Please try again later.' } }, { status: 500 });
  }
}

export const Contact = () => {
  const initDelay = tokens.base.durationS;
  const actionData = useActionData();
  useLeadEvent(actionData?.success, 'contact');
  const { state } = useNavigation();
  const sending = state === 'submitting';
  const t = useUi().contactPage;

  return (
    <Section className={styles.contact}>
      <Transition unmount in={!actionData?.success} timeout={1600}>
        {({ status, nodeRef }) => (
          <Form
            unstable_viewTransition
            className={styles.form}
            method="post"
            ref={nodeRef}
          >
            <Heading
              className={styles.title}
              data-status={status}
              level={3}
              as="h1"
              style={getDelay(tokens.base.durationXS, initDelay, 0.3)}
            >
              <DecoderText text={t.sayHello} start={status !== 'exited'} delay={300} />
            </Heading>
            <Divider
              className={styles.divider}
              data-status={status}
              style={getDelay(tokens.base.durationXS, initDelay, 0.4)}
            />
            <ContactFields data-status={status} errors={actionData?.errors} />
            {(actionData?.errors?.server || actionData?.errors?.credentials) && (
              <div className={styles.formError} role="alert">
                <div className={styles.formErrorContent}>
                  <div className={styles.formErrorMessage}>
                    <Icon className={styles.formErrorIcon} icon="error" />
                    {actionData.errors.server || actionData.errors.credentials}
                  </div>
                </div>
              </div>
            )}
            <Button
              className={styles.button}
              data-status={status}
              type="submit"
              disabled={sending}
              loading={sending}
              loadingText={t.sending}
              icon="send"
            >
              {t.sendMessage}
            </Button>
          </Form>
        )}
      </Transition>
      <Transition unmount in={actionData?.success}>
        {({ status, nodeRef }) => (
          <div className={styles.complete} aria-live="polite" ref={nodeRef}>
            <Heading
              level={3}
              as="h3"
              className={styles.completeTitle}
              data-status={status}
            >
              {t.sentTitle}
            </Heading>
            <Text
              size="l"
              as="p"
              className={styles.completeText}
              data-status={status}
              style={getDelay(tokens.base.durationXS)}
            >
              {t.sentText}
            </Text>
            <Button
              secondary
              iconHoverShift
              className={styles.completeButton}
              data-status={status}
              style={getDelay(tokens.base.durationM)}
              href="/"
              icon="chevron-right"
            >
              {t.backHome}
            </Button>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getDelay(delayMs, offset = numToMs(0), multiplier = 1) {
  const numDelay = msToNum(delayMs) * multiplier;
  return cssProps({ delay: numToMs((msToNum(offset) + numDelay).toFixed(0)) });
}
