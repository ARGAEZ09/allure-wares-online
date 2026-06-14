import shoes from "@/assets/cat-shoes.jpg";
import clothes from "@/assets/cat-clothes.jpg";
import fragrance from "@/assets/cat-fragrance.jpg";
import audio from "@/assets/cat-audio.jpg";
import accessories from "@/assets/cat-accessories.jpg";
import { getProductStock, type ProductId } from "@/lib/inventory";

export type Category = "zapatos" | "ropa" | "lociones" | "audifonos" | "accesorios";

export interface Product {
  id: ProductId;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  tag?: string;
  stock: number;
}

export const categories: { id: Category; label: string; image: string }[] = [
  { id: "zapatos", label: "Zapatos", image: shoes },
  { id: "ropa", label: "Ropa", image: clothes },
  { id: "lociones", label: "Lociones", image: fragrance },
  { id: "audifonos", label: "Audífonos", image: audio },
  { id: "accesorios", label: "Accesorios", image: accessories },
];

export const products: Product[] = [
  { id: "z1", name: "Sneakers Blancos Premium", price: 189000, category: "zapatos", image: shoes, description: "Cuero genuino, suela acolchada y diseño minimalista para cualquier ocasión.", tag: "Nuevo" },
  { id: "z2", name: "Mocasín Clásico Cuero", price: 245000, category: "zapatos", image: shoes, description: "Elegancia atemporal en cuero pulido de alta calidad." },
  { id: "z3", name: "Bota Urbana Cordobán", price: 320000, category: "zapatos", image: shoes, description: "Bota resistente con costuras reforzadas y acabado premium.", tag: "Bestseller" },
  { id: "r1", name: "Camisa Oversize Beige", price: 95000, category: "ropa", image: clothes, description: "Algodón orgánico con caída perfecta. Cómoda y versátil." },
  { id: "r2", name: "Chaqueta Bomber Negra", price: 220000, category: "ropa", image: clothes, description: "Tejido técnico repelente al agua con interior acolchado.", tag: "Edición Limitada" },
  { id: "r3", name: "Suéter Lana Merino", price: 175000, category: "ropa", image: clothes, description: "100% lana merino, cálido y ligero para el día a día." },
  { id: "l1", name: "Eau de Parfum Ámbar 100ml", price: 280000, category: "lociones", image: fragrance, description: "Notas cálidas de ámbar, vainilla y maderas nobles." },
  { id: "l2", name: "Fragancia Cítrica 75ml", price: 195000, category: "lociones", image: fragrance, description: "Frescura inmediata con corazón floral y fondo amaderado." },
  { id: "a1", name: "Audífonos Inalámbricos Oro", price: 450000, category: "audifonos", image: audio, description: "Cancelación activa de ruido, 40h de batería y sonido Hi-Fi.", tag: "Top Ventas" },
  { id: "a2", name: "Earbuds Pro Bluetooth", price: 220000, category: "audifonos", image: audio, description: "Aislamiento adaptativo y carga rápida USB-C." },
  { id: "ac1", name: "Reloj Análogo Dorado", price: 380000, category: "accesorios", image: accessories, description: "Movimiento de cuarzo, malla de acero inoxidable bañada en oro." },
  { id: "ac2", name: "Gafas de Sol Aviador", price: 145000, category: "accesorios", image: accessories, description: "Lentes polarizadas con protección UV400 y marco metálico." },
].map((product) => ({
  ...product,
  stock: getProductStock(product.id),
}));

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
