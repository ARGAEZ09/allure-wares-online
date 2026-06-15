import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { type Product, formatPrice } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  return (
    <div className="group relative flex flex-col">
      <Link
        to="/producto/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden rounded-xl bg-muted"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground backdrop-blur">
            {product.tag}
          </span>
        )}
        {(isOutOfStock || isLowStock) && (
          <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground backdrop-blur">
            {isOutOfStock ? "Agotado" : `Ultimas ${product.stock}`}
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (isOutOfStock) return;
            add(product.id);
            toast.success("Añadido al carrito", { description: product.name });
          }}
          disabled={isOutOfStock}
          className="absolute bottom-3 right-3 inline-flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-foreground text-background opacity-0 shadow-elegant transition-all duration-300 hover:bg-gold-gradient hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 group-hover:translate-y-0 group-hover:opacity-100"
          aria-label={isOutOfStock ? "Producto agotado" : "Añadir al carrito"}
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link to="/producto/$id" params={{ id: product.id }} className="font-medium leading-tight hover:underline">
            {product.name}
          </Link>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{product.category}</p>
        </div>
        <p className="whitespace-nowrap font-display text-lg font-semibold">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}
