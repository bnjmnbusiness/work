import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { hinzufuegen, lesen, schreiben, type CartItem } from '@/lib/cart';

interface CartState {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (variante: string, farbe: string, menge: number) => void;
  setQty: (index: number, delta: number) => void;
  remove: (index: number) => void;
}

const Ctx = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => lesen());
  const [open, setOpen] = useState(false);
  // Zeigt nach jedem Hinzufügen kurz eine Bestätigung am Warenkorb-Knopf.
  const [pulse, setPulse] = useState(0);

  const persist = useCallback((next: CartItem[]) => {
    schreiben(next);
    setItems(next);
  }, []);

  const add = useCallback((variante: string, farbe: string, menge: number) => {
    persist(hinzufuegen(lesen(), variante, farbe, menge));
    setPulse((p) => p + 1);
    setOpen(true);
  }, [persist]);

  const setQty = useCallback((index: number, delta: number) => {
    const next = [...lesen()];
    if (!next[index]) return;
    next[index].q += delta;
    if (next[index].q < 1) next.splice(index, 1);
    persist(next);
  }, [persist]);

  const remove = useCallback((index: number) => {
    const next = [...lesen()];
    next.splice(index, 1);
    persist(next);
  }, [persist]);

  /* bfcache: Kommt der Kunde per Zurück-Knopf aus dem Checkout, muss der
     Warenkorb frisch aus dem localStorage gezeichnet werden. */
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) setItems(lesen()); };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);

  const value = useMemo(() => ({ items, open, setOpen, add, setQty, remove, pulse }),
    [items, open, add, setQty, remove, pulse]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart ohne CartProvider');
  return ctx as CartState & { pulse: number };
}

/** Blockiert den Body-Scroll, solange `locked` true ist. */
export function useScrollLock(locked: boolean) {
  const prev = useRef('');
  useEffect(() => {
    if (locked) {
      prev.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev.current; };
    }
  }, [locked]);
}
