// Projekte als Overlay über der aktuellen Ansicht öffnen (History API).
// Ohne JavaScript funktionieren die Links als normale Seiten.
const host = document.getElementById('overlay-host')!;
const cache = new Map<string, string>();
let ausloeser: HTMLElement | null = null;
let startUrl = location.href;

async function lade(url: string) {
  if (!cache.has(url)) {
    const res = await fetch(url);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const el = doc.querySelector('[data-projekt-overlay]');
    if (!el) throw new Error('Kein Overlay gefunden');
    cache.set(url, el.outerHTML);
  }
  return cache.get(url)!;
}

async function oeffne(url: string, push = true) {
  try {
    host.innerHTML = await lade(url);
  } catch {
    location.href = url;
    return;
  }
  document.body.classList.add('gesperrt');
  if (push) history.pushState({ overlay: true }, '', url);
  host.querySelector<HTMLElement>('.schliessen')?.focus();
}

function schliesse(zurueck = true) {
  if (!host.firstChild) return;
  host.innerHTML = '';
  document.body.classList.remove('gesperrt');
  if (zurueck && history.state?.overlay) history.back();
  ausloeser?.focus();
}

document.addEventListener('click', (e) => {
  const ziel = e.target as HTMLElement;
  const link = ziel.closest<HTMLAnchorElement>('a[data-projekt]');
  if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
    e.preventDefault();
    ausloeser = link;
    startUrl = location.href;
    oeffne(link.href);
    return;
  }
  if (ziel.closest('#overlay-host [data-schliessen]')) {
    e.preventDefault();
    schliesse();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (host.firstChild) schliesse();
    else if (document.querySelector('main [data-projekt-overlay]')) location.href = document.querySelector<HTMLAnchorElement>('[data-schliessen]')!.href;
  }
});

window.addEventListener('popstate', (e) => {
  if (e.state?.overlay) oeffne(location.href, false);
  else if (host.firstChild) { schliesse(false); if (location.href !== startUrl) location.reload(); }
});
