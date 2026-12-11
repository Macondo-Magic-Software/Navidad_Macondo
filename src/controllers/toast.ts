import { useSyncExternalStore } from 'react';
import { StorageService } from '../models/storage/StorageService';
import { uid } from '../models/utils';

export interface Toast { id: string; message: string; tone: 'success' | 'error' }

let toasts: Toast[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function dismissToast(id: string) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export function notify(message: string, tone: Toast['tone'] = 'success') {
  if (toasts.some((t) => t.message === message)) return;
  const id = uid('toast');
  toasts = [...toasts, { id, message, tone }];
  emit();
  setTimeout(() => dismissToast(id), tone === 'error' ? 7000 : 3500);
}

StorageService.onError((message) => notify(message, 'error'));

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useToasts = () => useSyncExternalStore(subscribe, () => toasts);
