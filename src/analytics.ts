const id = (import.meta as ImportMeta & { env: Record<string, string> }).env.VITE_GA_ID ?? 'G-F9ESDBX6E9';
let loaded = false;
let last = '';

export function monitorPage(path: string) {
  if (!/^G-[A-Z0-9]+$/.test(id || '') || location.origin !== 'https://simplepdf.me') return;
  const w = window as unknown as Window & { dataLayer?: unknown[], [key: `ga-disable-${string}`]: boolean };
  function tag(..._args: unknown[]) {
    (w.dataLayer ??= []).push(arguments);
  }
  function sync() {
    let allowed = false;
    try { allowed = localStorage.getItem('simplepdf_cookie_consent') === 'accepted'; }
    catch { /* No storage means no analytics. */ }
    w[`ga-disable-${id}`] = !allowed;
    if (!allowed) { last = ''; return; }
    const url = new URL(path, location.origin);
    if (url.origin !== location.origin || last === url.pathname) return;
    const page = location.origin + url.pathname;
    if (!loaded) {
      loaded = true;
      tag('js', new Date());
      tag('config', id, { send_page_view: false, allow_google_signals: false,
        allow_ad_personalization_signals: false, page_location: page });
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.appendChild(script);
    }
    last = url.pathname;
    tag('event', 'page_view', { page_location: page, send_to: id });
  }
  sync();
  window.addEventListener('simplepdf:cookie-consent', sync);
  window.addEventListener('storage', sync);
  return () => {
    window.removeEventListener('simplepdf:cookie-consent', sync);
    window.removeEventListener('storage', sync);
  };
}
