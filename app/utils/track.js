import { useEffect } from 'react';

// Tells Google Tag Manager that a request came in, once per sent form. A tag
// in the container (Google Ads conversion, Analytics event) can fire on the
// custom event `contact_aanvraag`.
export function useLeadEvent(success, source) {
  useEffect(() => {
    if (!success) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'contact_aanvraag', form_source: source });
  }, [success, source]);
}
