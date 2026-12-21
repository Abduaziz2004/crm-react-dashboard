// Har bir testdan oldin: DOM matcherlar, toza localStorage va URL
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Node 25+ o'zining (fayl talab qiladigan) localStorage'iga ega va u jsdom'nikini
// yopib qo'yadi. Testlar barcha Node versiyalarida bir xil ishlashi uchun
// oddiy xotiradagi Storage o'rnatamiz.
class MemoryStorage {
  #data = new Map();
  get length() { return this.#data.size; }
  key(i) { return [...this.#data.keys()][i] ?? null; }
  getItem(k) { return this.#data.has(k) ? this.#data.get(k) : null; }
  setItem(k, v) { this.#data.set(k, String(v)); }
  removeItem(k) { this.#data.delete(k); }
  clear() { this.#data.clear(); }
}
Object.defineProperty(globalThis, 'localStorage', { value: new MemoryStorage(), configurable: true });

// Recharts jsdom'da ResizeObserver'ni talab qiladi
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.location.hash = '';
  document.documentElement.className = '';
});
