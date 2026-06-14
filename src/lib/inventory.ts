// ============================================================
// Inventario central de productos.
// Edita aqui las unidades disponibles de cada referencia.
// ============================================================

export const LOW_STOCK_THRESHOLD = 3;

export const PRODUCT_STOCK = {
  z1: 5,
  z2: 2,
  z3: 0,
  r1: 8,
  r2: 3,
  r3: 6,
  l1: 4,
  l2: 1,
  a1: 3,
  a2: 10,
  ac1: 2,
  ac2: 7,
} as const;

export type ProductId = keyof typeof PRODUCT_STOCK;

export const getProductStock = (productId: ProductId) => PRODUCT_STOCK[productId];

export const getStockStatus = (stock: number) => {
  if (stock <= 0) return "out";
  if (stock <= LOW_STOCK_THRESHOLD) return "low";
  return "available";
};
