import { useSignal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { authState } from '../lib/store';
import { loadSDK, getUser, onAuthChange, type TxidUser } from '../lib/auth';
// sync is gated by subscription, not auto-started on login

export function LoginPanel() {
  const ready = useSignal(false);

  useEffect(() => {
    loadSDK().then(() => {
      ready.value = true;

      // SDK init is async, wait briefly for session check
      setTimeout(() => {
        const user = getUser();
        if (user?.authenticated) {
          authState.value = { status: 'authenticated', pubkey: user.pubkey };
        }
      }, 500);

      // Listen for auth changes
      onAuthChange((user: TxidUser | null) => {
        if (user?.authenticated) {
          authState.value = { status: 'authenticated', pubkey: user.pubkey };
          } else {
          authState.value = { status: 'anonymous' };
        }
      });
    });
  }, []);

  // Nothing to draw: the toolbar's txid widget (#txid-auth-mount) is the login button and the
  // account menu, the same as on every txid site. This component only mirrors the SDK session
  // into authState, which sync and Settings read. It used to also print a cut-down pubkey here,
  // a second account display under Trash.
  void ready.value;
  return null;
}
