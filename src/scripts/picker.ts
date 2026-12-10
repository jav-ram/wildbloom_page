// One section shows at a time (a class, a race). Buttons with data-pick choose it; sections carry data-<kind>.
// The pick is kept in the URL hash, so links such as /hellebore/classes/#knight or /hellebore/races/#ooze work.
export function initPicker(kind: string) {
  const picks = [...document.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const sections = [...document.querySelectorAll<HTMLElement>(`[data-${kind}]`)];
  function show(name: string, scroll = false) {
    const target = sections.find((s) => s.dataset[kind] === name);
    if (!target) return;
    sections.forEach((s) => (s.hidden = s !== target));
    picks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === name)));
    if (scroll) target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  picks.forEach((b) => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.pick);
    show(b.dataset.pick!);
  }));
  const fromHash = () => show(location.hash.slice(1).toLowerCase(), true);
  window.addEventListener('hashchange', fromHash);
  if (location.hash) fromHash();
}
