import { signal } from '@preact/signals';

// The browser's install offer (beforeinstallprompt) comes once per page session. The settings panel mounts only while
// open, so the offer is held here from startup (main.tsx imports this). Fleet rule (2026-12-03): «앱 설치» in settings,
// right before the tip link, shown only while an offer is held.
type Offer = Event & { prompt: () => Promise<void>; userChoice: Promise<unknown> };
export const installOffer = signal<Offer | null>(null);

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installOffer.value = e as Offer; });
  window.addEventListener('appinstalled', () => { installOffer.value = null; });
}

export async function install(): Promise<void> {
  const o = installOffer.value;
  if (!o) return;
  installOffer.value = null;
  try { await o.prompt(); await o.userChoice; } catch { /* closed */ }
}
