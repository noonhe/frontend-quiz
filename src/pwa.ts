import { registerSW } from 'virtual:pwa-register';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
  }
}

type ToastAction = {
  label: string;
  run: () => void | Promise<void>;
};

type ToastOptions = {
  id: string;
  title: string;
  body: string;
  action?: ToastAction;
  dismissLabel?: string;
};

const INSTALL_DISMISS_KEY = 'js-ts-interview-quiz.install-toast-dismissed';

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in navigator &&
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

function ensureHost(): HTMLElement {
  let host = document.getElementById('pwa-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'pwa-toast-host';
    host.className = 'pwa-toast-host';
    host.setAttribute('aria-live', 'polite');
    host.setAttribute('aria-relevant', 'additions');
    document.body.appendChild(host);
  }
  return host;
}

function removeToast(id: string): void {
  document.getElementById(`pwa-toast-${id}`)?.remove();
}

function showToast(options: ToastOptions): void {
  const host = ensureHost();
  removeToast(options.id);

  const toast = document.createElement('div');
  toast.id = `pwa-toast-${options.id}`;
  toast.className = 'pwa-toast';
  toast.setAttribute('role', 'status');

  const copy = document.createElement('div');
  copy.className = 'pwa-toast-copy';

  const title = document.createElement('p');
  title.className = 'pwa-toast-title';
  title.textContent = options.title;

  const body = document.createElement('p');
  body.className = 'pwa-toast-body';
  body.textContent = options.body;

  copy.append(title, body);

  const actions = document.createElement('div');
  actions.className = 'pwa-toast-actions';

  if (options.action) {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'btn primary';
    actionBtn.textContent = options.action.label;
    actionBtn.addEventListener('click', () => {
      void options.action?.run();
    });
    actions.append(actionBtn);
  }

  const dismissBtn = document.createElement('button');
  dismissBtn.type = 'button';
  dismissBtn.className = 'btn ghost';
  dismissBtn.textContent = options.dismissLabel ?? 'Dismiss';
  dismissBtn.addEventListener('click', () => {
    if (options.id === 'install') {
      sessionStorage.setItem(INSTALL_DISMISS_KEY, '1');
    }
    removeToast(options.id);
  });
  actions.append(dismissBtn);

  toast.append(copy, actions);
  host.append(toast);
}

function setupInstallToast(): void {
  if (isStandalone()) {
    return;
  }

  let deferred: BeforeInstallPromptEvent | null = null;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferred = event;

    if (sessionStorage.getItem(INSTALL_DISMISS_KEY) === '1') {
      return;
    }

    showToast({
      id: 'install',
      title: 'Install app',
      body: 'Add Interview Prep to your device for faster access and offline quizzes.',
      action: {
        label: 'Install',
        run: async () => {
          if (!deferred) {
            return;
          }
          await deferred.prompt();
          await deferred.userChoice;
          deferred = null;
          removeToast('install');
        },
      },
      dismissLabel: 'Not now',
    });
  });

  window.addEventListener('appinstalled', () => {
    deferred = null;
    removeToast('install');
  });
}

/** Register the service worker and surface install / update / offline toasts. */
export function initPwa(): void {
  setupInstallToast();

  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      showToast({
        id: 'update',
        title: 'Update available',
        body: 'A new version of Interview Prep is ready. Reload to apply it.',
        action: {
          label: 'Reload',
          run: async () => {
            await updateSW(true);
          },
        },
        dismissLabel: 'Later',
      });
    },
    onOfflineReady() {
      showToast({
        id: 'offline',
        title: 'Ready offline',
        body: 'This app is cached for offline use on this device.',
        dismissLabel: 'Got it',
      });
      window.setTimeout(() => removeToast('offline'), 8000);
    },
  });
}
