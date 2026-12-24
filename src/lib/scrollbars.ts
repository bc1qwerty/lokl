// Marks a pane .is-scrolling while it moves, so the thin bar of reset.css shows; gone 0.8 s after it stops.
// The login widget does the same, but lokl loads it only with the login panel. Scroll events do not bubble.
const quiet = new WeakMap<Element, ReturnType<typeof setTimeout>>();
document.addEventListener('scroll', (e) => {
  const el = e.target === document ? document.documentElement : (e.target as Element);
  if (!el?.classList) return;
  el.classList.add('is-scrolling');
  clearTimeout(quiet.get(el));
  quiet.set(el, setTimeout(() => el.classList.remove('is-scrolling'), 800));
}, { capture: true, passive: true });
