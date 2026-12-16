// IndexedDB 封装。不可用时退回内存，保证 App 在任何环境下都能跑起来。

const DB_NAME = 'kb-app';
const DB_VER = 1;
const STORES = ['entries', 'edges', 'meta'];

let dbPromise = null;
const memory = { entries: new Map(), edges: new Map(), meta: new Map() };
let useMemory = false;

function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      useMemory = true;
      resolve(null);
      return;
    }
    let req;
    try {
      req = indexedDB.open(DB_NAME, DB_VER);
    } catch (e) {
      useMemory = true;
      resolve(null);
      return;
    }
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of STORES) {
        if (!db.objectStoreNames.contains(s)) {
          db.createObjectStore(s, { keyPath: s === 'meta' ? 'key' : 'id' });
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      useMemory = true;
      resolve(null);
    };
    req.onblocked = () => {
      useMemory = true;
      resolve(null);
    };
  });
  return dbPromise;
}

// 回调约定：fn(os, mem) —— IndexedDB 模式下 os 是对象仓库、mem 为 null；
// 内存回退模式下 os 为 null、mem 是 Map。
function tx(store, mode, fn) {
  return open().then((db) => {
    if (!db) return fn(null, memory[store]);
    return new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      const os = t.objectStore(store);
      let result;
      Promise.resolve(fn(os, null)).then((r) => {
        result = r;
      });
      t.oncomplete = () => resolve(result);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    });
  });
}

const wrap = (r) =>
  new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });

export const db = {
  async getAll(store) {
    return tx(store, 'readonly', (os, mem) =>
      mem ? Array.from(mem.values()) : wrap(os.getAll())
    );
  },
  async put(store, value) {
    return tx(store, 'readwrite', (os, mem) => {
      if (mem) mem.set(value.id || value.key, value);
      else os.put(value);
    });
  },
  async putMany(store, values) {
    return tx(store, 'readwrite', (os, mem) => {
      for (const v of values) {
        if (mem) mem.set(v.id || v.key, v);
        else os.put(v);
      }
    });
  },
  async del(store, key) {
    return tx(store, 'readwrite', (os, mem) => {
      if (mem) mem.delete(key);
      else os.delete(key);
    });
  },
  async clear(store) {
    return tx(store, 'readwrite', (os, mem) => {
      if (mem) mem.clear();
      else os.clear();
    });
  },
  isMemory: () => useMemory,
};
