// Gemeinsame Helfer für Overlay-Bewegungen (Werte aus Figma-Prototyp:
// Info „Move in“ von unten, Ease out 350 ms; Projekte „Move in“ von rechts, Ease out 300 ms).

const reduziert = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Klasse `offen` im nächsten Frame setzen, damit die Einblend-Transition startet. */
export function einblenden(el: HTMLElement) {
  el.getBoundingClientRect(); // Reflow: Startzustand festschreiben
  el.classList.add('offen');
}

/** Klasse `offen` entfernen und warten, bis die gegenläufige Transition fertig ist. */
export function ausblenden(el: HTMLElement, teil: HTMLElement | null, ms: number): Promise<void> {
  el.classList.remove('offen');
  if (reduziert() || !teil) return Promise.resolve();
  return new Promise((fertig) => {
    let erledigt = false;
    const ende = () => { if (erledigt) return; erledigt = true; teil.removeEventListener('transitionend', beiEnde); fertig(); };
    const beiEnde = (e: TransitionEvent) => { if (e.target === teil && e.propertyName === 'transform') ende(); };
    teil.addEventListener('transitionend', beiEnde);
    setTimeout(ende, ms + 80); // Fallback, falls transitionend ausbleibt
  });
}
