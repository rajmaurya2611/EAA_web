// GA4: automatic cookieless measurement; cookies require an explicit preference.
const ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-8BNJZHEDD9');
export const analyticsEnabled = import.meta.env.VITE_ANALYTICS_ENABLED !== 'false' &&
  ((import.meta.env.PROD && ['engineersataktu.in', 'www.engineersataktu.in'].includes(location.hostname)) || import.meta.env.VITE_ANALYTICS_DEBUG === 'true') && /^G-[A-Z0-9]+$/.test(ID);
const key = 'eaa_analytics_consent_v1';
type Choice = 'granted' | 'denied';
type Param = string | number | boolean;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean | undefined };
const w = window as unknown as AnalyticsWindow;
let choice: Choice | null = null;
try { const value = localStorage.getItem(key); if (value === 'granted' || value === 'denied') choice = value; } catch { /* storage blocked */ }
let loaded = false;
let lastPath = '';
export function getConsent() { return choice; }
export function setConsent(value: Choice) {
  choice = value;
  try { localStorage.setItem(key, value); } catch { /* session-only preference */ }
  w[`ga-disable-${ID}`] = value !== 'granted';
  if (value === 'denied') {
    lastPath = '';
    w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    // Remove accessible GA cookies for this site, including parent-domain variants.
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', location.hostname, 'engineersataktu.in']) {
        document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`;
      }
    }
  }
  if (value === 'granted') { lastPath = ''; trackPage(location.pathname); }
  window.dispatchEvent(new Event('eaa:consent'));
}
export function resetConsent() {
  setConsent('denied');
  try { localStorage.removeItem(key); } catch { /* storage blocked */ }
  choice = null;
}
export function safePage(path = location.pathname): string {
  if (path === '/' || path === '/notices' || path === '/privacypolicy') return path;
  if (/^\/notices\/[\w.-]{1,100}$/.test(path)) return path;
  return '/other';
}
function externalReferrer(): string {
  try { const url = new URL(document.referrer); return url.origin === location.origin ? '' : url.origin; } catch { return ''; }
}
function init() {
  if (!analyticsEnabled || choice === 'denied') return false;
  w[`ga-disable-${ID}`] = false;
  if (loaded) { return true; }
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer?.push(arguments); };
  w.gtag('consent', 'default', { analytics_storage: choice === 'granted' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.gtag('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + safePage(), page_referrer: externalReferrer(), page_title: 'Engineers at AKTU', ...(import.meta.env.VITE_ANALYTICS_DEBUG === 'true' ? { debug_mode: true } : {}) });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
  script.onerror = () => { /* analytics never blocks application */ };
  document.head.appendChild(script);
  loaded = true;
  return true;
}
export function track(name: string, params: Record<string, Param> = {}) {
  if (!init()) return;
  w.gtag?.('event', name, { ...params, send_to: ID, page_location: location.origin + safePage(), page_title: 'Engineers at AKTU' });
}
export function trackPage(path: string) {
  if (!init()) return;
  w.gtag?.('consent', 'update', { analytics_storage: choice === 'granted' ? 'granted' : 'denied' });
  const safe = safePage(path);
  if (lastPath === safe) return;
  const referrer = lastPath ? location.origin + lastPath : externalReferrer();
  lastPath = safe;
  const title = safe === '/' ? 'Home' : safe === '/notices' ? 'AKTU Notices' : safe.startsWith('/notices/') ? 'Notice detail' : 'Privacy policy';
  w.gtag?.('set', { page_location: location.origin + safe, page_referrer: referrer, page_title: title });
  w.gtag?.('event', 'page_view', { send_to: ID, page_location: location.origin + safe, page_referrer: referrer, page_title: title });
}

