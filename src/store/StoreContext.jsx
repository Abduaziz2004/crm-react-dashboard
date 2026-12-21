// =============================================================
// StoreContext — butun ilova uchun yagona holat (Context + useReducer).
// O'zgarishlar avtomatik localStorage'ga yoziladi: sahifa yangilansa ham
// ma'lumot saqlanib qoladi. Redux kabi kutubxonasiz, lekin xuddi shu g'oya.
// =============================================================
import { createContext, useContext, useEffect, useReducer } from 'react';
import { initialState, reducer } from './reducer.js';

const KEY = 'smartcrm-state-v1';
const StoreContext = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved ? { ...initialState, ...saved } : initialState;
  } catch {
    return initialState; // buzilgan ma'lumot bo'lsa — demo holatdan boshlaymiz
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>;
}

/** Komponentlarda: const { state, dispatch } = useStore(); */
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore faqat <StoreProvider> ichida ishlatiladi');
  return ctx;
}
