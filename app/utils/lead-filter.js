// Strict filter for contact form submissions. Two outcomes:
//   { spam: true }      drop silently, the sender sees "sent" so bots learn nothing
//   { errors: {...} }   a real person made a fixable mistake, show it on the form
// Only business enquiries should reach info@gbict.nl.

const FREE_MAIL = new Set([
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.nl', 'outlook.com', 'outlook.nl',
  'live.com', 'live.nl', 'msn.com', 'yahoo.com', 'yahoo.nl', 'ymail.com', 'icloud.com',
  'me.com', 'mac.com', 'aol.com', 'gmx.com', 'gmx.net', 'gmx.de', 'web.de', 'mail.com',
  'proton.me', 'protonmail.com', 'zoho.com', 'yandex.com', 'yandex.ru', 'mail.ru',
  'qq.com', '163.com', 'ziggo.nl', 'kpnmail.nl', 'kpnplanet.nl', 'planet.nl', 'home.nl',
  'chello.nl', 'xs4all.nl', 'upcmail.nl', 'tele2.nl', 'hetnet.nl', 'casema.nl', 'telfort.nl',
]);

const DISPOSABLE = /(mailinator|guerrillamail|10minutemail|tempmail|temp-mail|yopmail|trashmail|sharklasers|getnada|dispostable|maildrop|throwaway|fakeinbox|mintemail|moakt|emailondeck)/i;

// Typical cold pitches and junk that arrive through contact forms.
const SPAM_WORDS = /\b(seo services|seo agency|backlinks?|link ?building|guest ?post|first page of google|rank(ing)? (your|on)|google ranking|web ?traffic|crypto|bitcoin|forex|casino|betting|loan|viagra|cialis|porn|sex|dating|escort|investment opportunity|offshore|virtual assistant|lead ?list|email list|database of|b2b data|marketing services|web design services|app development services|we are a (team|company) of|dear sir|dear madam|hello sir|kindly|whatsapp me|telegram|usdt|nft)\b/i;

const URL_SRC = '(https?:\\/\\/|www\\.|\\b[a-z0-9-]+\\.(com|net|org|ru|cn|xyz|top|info|biz|io|co)\\b)';
const URL_ALL = new RegExp(URL_SRC, 'gi');
const URL_ONE = new RegExp(URL_SRC, 'i');
const FOREIGN_SCRIPT = /[Ѐ-ӿ؀-ۿ฀-๿぀-ヿ㐀-鿿가-힯]/;
const NAME_RE = /^[\p{L}][\p{L}' .-]{0,99}$/u;
const PHONE_RE = /^[+()0-9 .-]{8,20}$/;
const EMAIL_RE = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

const MIN_FILL_MS = 4000;
const MAX_FILL_MS = 1000 * 60 * 60 * 24 * 2;

async function hasMailServer(domain) {
  try {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`, {
      headers: { accept: 'application/dns-json' },
    });
    if (!res.ok) return true; // DNS lookup itself failed: do not punish the sender
    const data = await res.json();
    return Array.isArray(data.Answer) && data.Answer.length > 0;
  } catch {
    return true;
  }
}

export async function checkLead(f) {
  // 1. Bots: honeypot, no browser timing, or filled in faster than a human can.
  if (f.honeypot) return { spam: true, reason: 'honeypot' };
  const started = Number(f.startedAt);
  const elapsed = Date.now() - started;
  if (!started || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return { spam: true, reason: 'timing' };
  }

  // 2. Junk content: links, foreign scripts, cold pitches, gibberish.
  const allText = [f.firstName, f.lastName, f.company, f.message].join(' ');
  if (FOREIGN_SCRIPT.test(allText)) return { spam: true, reason: 'script' };
  if (SPAM_WORDS.test(allText)) return { spam: true, reason: 'words' };
  const links = (f.message.match(URL_ALL) || []).length;
  if (links > 1 || URL_ONE.test(f.firstName + f.lastName + f.company)) {
    return { spam: true, reason: 'links' };
  }
  if (f.firstName && f.firstName.toLowerCase() === f.lastName.toLowerCase()) {
    return { spam: true, reason: 'same-name' };
  }
  if (/(.)\1{4,}/.test(allText) || /[bcdfghjklmnpqrstvwxz]{7,}/i.test(allText)) {
    return { spam: true, reason: 'gibberish' };
  }

  // 3. A real person, but not a complete business enquiry: tell them.
  const errors = {};
  if (!f.firstName || !NAME_RE.test(f.firstName)) errors.firstName = 'Vul je voornaam in.';
  if (!f.lastName || !NAME_RE.test(f.lastName)) errors.lastName = 'Vul je achternaam in.';
  if (!f.company || f.company.length < 2) errors.company = 'Vul de naam van je bedrijf in.';
  if (!f.size) errors.size = 'Kies hoeveel mensen er bij je bedrijf werken.';
  if (!f.role) errors.role = 'Kies je rol.';
  if (f.phone && !PHONE_RE.test(f.phone)) errors.phone = 'Vul een geldig telefoonnummer in.';

  const domain = (f.email.split('@')[1] || '').toLowerCase();
  if (!EMAIL_RE.test(f.email)) {
    errors.email = 'Vul een geldig e-mailadres in.';
  } else if (DISPOSABLE.test(domain)) {
    return { spam: true, reason: 'disposable' };
  } else if (FREE_MAIL.has(domain)) {
    errors.email = 'Gebruik je zakelijke e-mailadres, dus met de domeinnaam van je bedrijf.';
  } else if (!(await hasMailServer(domain))) {
    errors.email = 'Dit e-mailadres bestaat niet. Controleer de domeinnaam.';
  }

  if (Object.keys(errors).length) return { errors };
  return { ok: true };
}

// Cloudflare Turnstile check. Without a secret configured (local, previews) it
// is skipped, so the other filters still protect the form.
export async function checkHuman(token, secret, ip) {
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new FormData();
    body.append('secret', secret);
    body.append('response', token);
    if (ip) body.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = await res.json();
    if (data.success === true) return true;
    const codes = data['error-codes'] || [];
    // A wrong or missing secret is our own setup mistake, not a bot: never
    // let that block real enquiries. Log it so it gets noticed and fixed.
    if (codes.some(code => code.includes('secret'))) {
      console.error('Turnstile secret misconfigured:', codes.join(', '));
      return true;
    }
    return false;
  } catch {
    return true; // Turnstile itself down: do not lose real enquiries
  }
}
