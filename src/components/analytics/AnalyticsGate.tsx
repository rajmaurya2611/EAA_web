import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { analyticsEnabled, getConsent, setConsent, track, trackPage, safePage } from '../../lib/analytics';

export default function AnalyticsGate() {
  const { pathname } = useLocation();
  const [consent, setCurrent] = useState(getConsent);
  const [settings, setSettings] = useState(false);
  useEffect(() => {
    const sync = () => setCurrent(getConsent());
    const open = () => setSettings(true);
    window.addEventListener('eaa:consent', sync);
    window.addEventListener('eaa:analytics-settings', open);
    return () => { window.removeEventListener('eaa:consent', sync); window.removeEventListener('eaa:analytics-settings', open); };
  }, []);
  useEffect(() => { if (consent === 'granted') trackPage(pathname); }, [consent, pathname]);
  useEffect(() => {
    if (consent !== 'granted' || !analyticsEnabled) return;
    const seen = new Set<number>();
    const sections = new Set<string>();
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      for (const entry of entries) {
        const section = (entry.target as HTMLElement).dataset.section;
        if (entry.isIntersecting && section && !sections.has(section)) { sections.add(section); track('section_view', { section_name: section }); }
      }
    }, { threshold: 0.2 });
    const scan = () => document.querySelectorAll('[data-section]').forEach(node => observer?.observe(node));
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    const scroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height < 100) return;
      const percent = 100 * window.scrollY / height;
      for (const threshold of [25, 50, 75, 100]) {
        if (percent >= threshold - 0.5 && !seen.has(threshold)) { seen.add(threshold); track('scroll_depth', { percent_scrolled: threshold }); }
      }
    };
    const click = (e: MouseEvent) => {
      const anchor = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const event = anchor.dataset.analytics;
      if (event) { track(event, anchor.dataset.noticeId ? { notice_id: anchor.dataset.noticeId } : {}); return; }
      const url = new URL(anchor.href, location.origin);
      if (url.hostname === 'play.google.com') track('app_download_click');
      else if (['www.linkedin.com', 'www.instagram.com'].includes(url.hostname)) track('social_link_click', { destination: url.hostname });
      else if (url.protocol === 'mailto:') track(anchor.closest('section') ? 'sponsorship_click' : 'contact_click');
      else if (url.hostname === 'aktu.ac.in' || url.hostname.endsWith('.aktu.ac.in')) track('official_link_click', { destination: url.hostname });
      else if (url.origin !== location.origin && /^https?:$/.test(url.protocol)) track('outbound_click', { destination: url.hostname });
    };
    const error = () => track('app_error', { error_type: 'runtime' });
    const rejection = () => track('app_error', { error_type: 'unhandled_rejection' });
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('click', click);
    window.addEventListener('error', error);
    window.addEventListener('unhandledrejection', rejection);
    return () => { observer?.disconnect(); mutations.disconnect(); window.removeEventListener('scroll', scroll); document.removeEventListener('click', click); window.removeEventListener('error', error); window.removeEventListener('unhandledrejection', rejection); };
  }, [consent, pathname]);
  if (!analyticsEnabled) return null;
  return <>
    {consent === 'granted' && import.meta.env.PROD && import.meta.env.VITE_ANALYTICS_DEBUG !== 'true' && <Analytics beforeSend={event => { try { const url = new URL(event.url, location.origin); return { ...event, url: url.origin + safePage(url.pathname) }; } catch { return null; } }} />}
    {(consent === null || settings) && <aside className="eaa-consent" aria-label="Analytics preferences">
      <div><strong>Help us improve your experience.</strong><p>Optional analytics help us understand which pages and features are useful. <a href="/privacypolicy">Privacy policy</a></p></div>
      <div className="eaa-consent-actions"><button className="eaa-button secondary" onClick={() => { setConsent('denied'); setSettings(false); if (consent === 'granted') window.location.reload(); }}>No thanks</button><button className="eaa-button" onClick={() => { setConsent('granted'); setSettings(false); }}>Allow analytics</button></div>
    </aside>}
  </>;
}
