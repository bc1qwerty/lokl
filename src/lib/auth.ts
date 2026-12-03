// Thin wrapper around txid-auth.js SDK (window.txidAuth)

declare global {
  interface Window {
    txidAuth?: {
      openLogin: () => void;
      getUser: () => TxidUser | null;
      getCsrfToken: () => string | null;
      onAuthChange: (cb: (user: TxidUser | null) => void) => void;
    };
  }
}

export interface TxidUser {
  authenticated: boolean;
  pubkey: string;
  displayName?: string;
  selectedIcon?: string;
  avatarUrl?: string;
  isAdmin?: boolean;
  csrfToken?: string;
}

// The widget is pinned: a versioned address plus its integrity hash, so the browser refuses bytes that differ.
// It no longer updates by itself. Bump both with archive libs/auth/scripts/pin.mjs, then release.
// The widget injects its own stylesheet, pinned the same way.
const SDK_URL = 'https://api.txid.uk/sdk/eee6ac28785b/txid-auth.js';
const SDK_SRI = 'sha384-7awFPieosqFslcGD33el5vJ38YOS1BJDgGMnDUXwrxlYBwbfSK9RC8NdwNNnn5Eq';
let sdkLoaded = false;

export function loadSDK(): Promise<void> {
  if (sdkLoaded) return Promise.resolve();

  return new Promise((resolve) => {
    // JS
    const script = document.createElement('script');
    script.src = SDK_URL;
    script.integrity = SDK_SRI;
    script.crossOrigin = 'anonymous';   // integrity on a cross-origin script needs CORS mode
    script.defer = true;
    script.onload = () => {
      sdkLoaded = true;
      resolve();
    };
    script.onerror = () => resolve(); // graceful degradation
    document.head.appendChild(script);
  });
}

export function openLogin(): void {
  window.txidAuth?.openLogin();
}

export function getUser(): TxidUser | null {
  return window.txidAuth?.getUser() ?? null;
}

export function onAuthChange(cb: (user: TxidUser | null) => void): void {
  window.txidAuth?.onAuthChange(cb);
}

export function isAuthenticated(): boolean {
  const user = getUser();
  return !!user?.authenticated;
}
