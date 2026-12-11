/** Adaptador clave/valor: IndexedDB con respaldo en localStorage. */
export interface KeyValueAdapter {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
}

const DB_NAME = 'lumina-noel';
const STORE = 'kv';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('IndexedDB bloqueado'));
  });
}

function indexedDbAdapter(db: IDBDatabase): KeyValueAdapter {
  return {
    get<T>(key: string) {
      return new Promise<T | undefined>((resolve, reject) => {
        const request = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
        request.onsuccess = () => resolve(request.result as T | undefined);
        request.onerror = () => reject(request.error);
      });
    },
    set(key, value) {
      return new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    },
  };
}

const localStorageAdapter: KeyValueAdapter = {
  async get<T>(key: string) {
    const raw = localStorage.getItem(`${DB_NAME}:${key}`);
    return raw === null ? undefined : (JSON.parse(raw) as T);
  },
  async set(key, value) {
    localStorage.setItem(`${DB_NAME}:${key}`, JSON.stringify(value));
  },
};

export async function createAdapter(): Promise<KeyValueAdapter> {
  try {
    return indexedDbAdapter(await openDatabase());
  } catch (error) {
    console.warn('IndexedDB no disponible; se usa localStorage.', error);
    return localStorageAdapter;
  }
}
