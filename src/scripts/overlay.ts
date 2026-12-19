// Projekte als Overlay über der aktuellen Ansicht öffnen (History API).
// Ohne JavaScript funktionieren die Links als normale Seiten.
import { einblenden, ausblenden } from './bewegung';

const host = document.getElementById('overlay-host')!;
const DAUER = 300; // Figma: Move in von rechts, Ease out 300 ms
let lauf = 0; // verhindert, dass ein altes Schließen ein neues Overlay leert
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
  const warOffen = host.querySelector('.projekt-overlay.offen') !== null;
  let html: string;
  try {
    html = await lade(url);
  } catch {
    location.href = url;
    return;
  }
  lauf++;
  host.innerHTML = html;
  const overlay = host.firstElementChild as HTMLElement;
  // Wechsel zwischen Projekten ohne erneutes Einschieben
  if (warOffen) overlay.classList.add('offen');
  else einblenden(overlay);
  document.body.classList.add('gesperrt');
  if (push) history.pushState({ overlay: true }, '', url);
  host.querySelector<HTMLElement>('.schliessen')?.focus();
}

async function schliesse(zurueck = true) {
  const overlay = host.querySelector<HTMLElement>('.projekt-overlay.offen');
  if (!overlay) return;
  const meinLauf = ++lauf;
  if (zurueck && history.state?.overlay) history.back();
  ausloeser?.focus({ preventScroll: true });
  await ausblenden(overlay, overlay.querySelector('.seite'), DAUER);
  if (meinLauf !== lauf) return;
  host.innerHTML = '';
  document.body.classList.remove('gesperrt');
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
    if (host.querySelector('.projekt-overlay.offen')) schliesse();
    else if (document.querySelector('main [data-projekt-overlay]')) location.href = document.querySelector<HTMLAnchorElement>('[data-schliessen]')!.href;
  }
});

window.addEventListener('popstate', (e) => {
  if (e.state?.overlay) oeffne(location.href, false);
  else if (host.querySelector('.projekt-overlay.offen')) { schliesse(false); if (location.href !== startUrl) location.reload(); }
});
