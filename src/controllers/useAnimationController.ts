import { StorageService } from '../models/storage/StorageService';
import type { AnimationSettings } from '../models/types';
import { useStore } from './useStore';

const update = (patch: Partial<AnimationSettings>) =>
  void StorageService.set('animation', (current) => ({ ...current, ...patch }));

export function useAnimationController() {
  const settings = useStore('animation');
  return { settings, update };
}
