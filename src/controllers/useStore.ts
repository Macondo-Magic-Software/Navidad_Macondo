import { useSyncExternalStore } from 'react';
import { StorageService } from '../models/storage/StorageService';
import type { AppState, StateKey } from '../models/types';

export function useStore<K extends StateKey>(key: K): AppState[K] {
  return useSyncExternalStore(StorageService.subscribe, () => StorageService.get(key));
}
