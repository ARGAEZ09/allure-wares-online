import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./products";

export interface CartItem {
  cartId: string;
  productId: string;
  qty: number;
  option?: string;
}

interface CartCtx {
  items: CartItem[];
  add: (productId: string, qty?: number, option?: string) => void;
  remove: (cartId: string) => void;
  setQty: (cartId: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
  detailed: (CartItem & { product: Product })[];
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "lumen-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = (productId: string, qty = 1, option?: string) =>
    setItems((cur) => {
      const cartId = option ? `${productId}_${option}` : productId;
      const ex = cur.find((i) => i.cartId === cartId);
      if (ex) return cur.map((i) => (i.cartId === cartId ? { ...i, qty: i.qty + qty } : i));
      return [...cur, { cartId, productId, qty, option }];
    });

  const remove = (cartId: string) => setItems((cur) => cur.filter((i) => i.cartId !== cartId));

  const setQty = (cartId: string, qty: number) =>
    setItems((cur) =>
      qty <= 0 ? cur.filter((i) => i.cartId !== cartId) : cur.map((i) => (i.cartId === cartId ? { ...i, qty } : i))
    );

  const clear = () => setItems([]);

  const detailed = items
    .map((i) => {
      const product = products.find((p) => p.id === i.productId);
      return product ? { ...i, product } : null;
    })
    .filter(Boolean) as (CartItem & { product: Product })[];

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = detailed.reduce((s, i) => s + i.product.price * i.qty, 0);

  return <Ctx.Provider value={{ items, add, remove, setQty, clear, count, total, detailed }}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
