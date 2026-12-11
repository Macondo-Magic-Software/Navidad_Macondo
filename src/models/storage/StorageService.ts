import { createSeed } from '../seed/seedData';
import type { AppState, StateKey } from '../types';
import { createAdapter, type KeyValueAdapter } from './db';

const CHANNEL = 'lumina-noel-sync';
type Listener = () => void;

/**
 * Almacén reactivo: caché en memoria (lecturas síncronas) + persistencia asíncrona.
 * Los cambios se propagan a otras pestañas con BroadcastChannel.
 */
class StorageServiceImpl {
  private state!: AppState;
  private adapter!: KeyValueAdapter;
  private listeners = new Set<Listener>();
  private errorListeners = new Set<(message: string) => void>();
  private queues = new Map<StateKey, Promise<unknown>>();
  private channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL) : null;
  private initPromise: Promise<void> | null = null;

  init(): Promise<void> {
    this.initPromise ??= this.load();
    return this.initPromise;
  }

  private async load(): Promise<void> {
    this.adapter = await createAdapter();
    const seed = createSeed();
    const state = { ...seed };
    const keys = Object.keys(seed) as StateKey[];
    await Promise.all(
      keys.map(async (key) => {
        const stored = await this.adapter.get(key);
        if (stored === undefined) await this.adapter.set(key, seed[key]);
        else Object.assign(state, { [key]: stored });
      }),
    );
    this.state = state;

    if (this.channel) {
      this.channel.onmessage = async (event: MessageEvent<StateKey>) => {
        const value = await this.adapter.get(event.data);
        if (value !== undefined) this.commit(event.data, value as AppState[StateKey]);
      };
    }
  }

  get<K extends StateKey>(key: K): AppState[K] {
    return this.state[key];
  }

  /** Actualiza al instante la interfaz y devuelve `true` si el cambio quedó guardado. */
  set<K extends StateKey>(key: K, updater: (current: AppState[K]) => AppState[K]): Promise<boolean> {
    const next = updater(this.state[key]);
    this.commit(key, next);

    const write = (this.queues.get(key) ?? Promise.resolve()).then(async () => {
      try {
        await this.adapter.set(key, next);
        this.channel?.postMessage(key);
        return true;
      } catch (error) {
        console.error(error);
        this.errorListeners.forEach((fn) =>
          fn('No se pudo guardar el cambio: el almacenamiento del navegador está lleno o bloqueado.'),
        );
        return false;
      }
    });
    this.queues.set(key, write);
    return write;
  }

  async reset(): Promise<void> {
    const seed = createSeed();
    const keys = Object.keys(seed) as StateKey[];
    await Promise.all(keys.map((key) => this.set(key, () => seed[key] as never)));
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  onError(listener: (message: string) => void): () => void {
    this.errorListeners.add(listener);
    return () => this.errorListeners.delete(listener);
  }

  private commit<K extends StateKey>(key: K, value: AppState[K]): void {
    this.state = { ...this.state, [key]: value };
    this.listeners.forEach((listener) => listener());
  }
}

export const StorageService = new StorageServiceImpl();
