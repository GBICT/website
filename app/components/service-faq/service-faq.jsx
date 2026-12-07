import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useLocale } from '~/i18n';
import styles from './service-faq.module.css';

const copy = {
  en: { label: 'Good to know', title: 'Frequently asked' },
  nl: { label: 'Goed om te weten', title: 'Veelgestelde vragen' },
};

// The questions people search for, shown on the page itself (the same text is in
// the FAQPage structured data, which Google requires to be visible).
export const ServiceFaq = ({ faqs }) => {
  const c = copy[useLocale()] || copy.nl;
  if (!faqs?.length) return null;

  return (
    <Section as="section" className={styles.faq} aria-labelledby="service-faq-title">
      <div className={styles.faqInner}>
        <div className={styles.faqHead}>
          <Text className={styles.label} size="s" as="p">
            {c.label}
          </Text>
          <Heading id="service-faq-title" level={3} as="h2">
            {c.title}
          </Heading>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details key={index} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>
                <h3 className={styles.faqQuestionText}>{faq.question}</h3>
                <svg
                  className={styles.faqIcon}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <Text size="m" as="p" className={styles.faqAnswer}>
                {faq.answer}
              </Text>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
};
