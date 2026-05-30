import { useSyncExternalStore } from "react";
import { PRODUCTS, type Product } from "./products";

export interface CartLine {
  productId: string;
  qty: number;
}

const KEY = "gfd-cart";
let lines: CartLine[] = load();
const listeners = new Set<() => void>();

function load(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

function save() {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

export const cart = {
  add(productId: string, qty = 1) {
    const existing = lines.find((l) => l.productId === productId);
    if (existing) existing.qty += qty;
    else lines = [...lines, { productId, qty }];
    save();
  },
  setQty(productId: string, qty: number) {
    if (qty <= 0) {
      lines = lines.filter((l) => l.productId !== productId);
    } else {
      lines = lines.map((l) => (l.productId === productId ? { ...l, qty } : l));
    }
    save();
  },
  remove(productId: string) {
    lines = lines.filter((l) => l.productId !== productId);
    save();
  },
  clear() {
    lines = [];
    save();
  },
  get() {
    return lines;
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useCart() {
  const snap = useSyncExternalStore(
    (cb) => cart.subscribe(cb),
    () => lines,
    () => [],
  );
  const detailed = snap
    .map((l) => {
      const p = PRODUCTS.find((p) => p.id === l.productId);
      return p ? { product: p, qty: l.qty } : null;
    })
    .filter(Boolean) as { product: Product; qty: number }[];
  const subtotal = detailed.reduce((s, l) => s + l.product.price * l.qty, 0);
  const count = detailed.reduce((s, l) => s + l.qty, 0);
  return { lines: detailed, subtotal, count };
}
