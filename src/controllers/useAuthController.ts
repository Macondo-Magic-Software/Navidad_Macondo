import { useSyncExternalStore } from 'react';

/** Autenticación SIMULADA para la demo: no protege datos reales. */
export const DEMO_CREDENTIALS = { email: 'admin@luminanoel.demo', password: 'Navidad2026' };

const SESSION_KEY = 'lumina-noel:session';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
};

const actions = {
  login(email: string, password: string): boolean {
    const ok = email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password;
    if (ok) {
      localStorage.setItem(SESSION_KEY, new Date().toISOString());
      emit();
    }
    return ok;
  },
  logout() {
    localStorage.removeItem(SESSION_KEY);
    emit();
  },
};

export function useAuthController() {
  const isAuthenticated = useSyncExternalStore(subscribe, () => localStorage.getItem(SESSION_KEY) !== null);
  return { isAuthenticated, ...actions };
}
