import { Link } from "@tanstack/react-router";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-gold-gradient shadow-gold" />
          <span className="font-display text-2xl font-semibold tracking-tight">Lumen<span className="text-gold">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link to="/" className="text-foreground/70 transition-colors hover:text-foreground">Inicio</Link>
          <Link to="/tienda" className="text-foreground/70 transition-colors hover:text-foreground">Tienda</Link>
          <a href="/#categorias" className="text-foreground/70 transition-colors hover:text-foreground">Categorías</a>
          <a href="/#contacto" className="text-foreground/70 transition-colors hover:text-foreground">Contacto</a>
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Buscar"><Search className="h-5 w-5" /></Button>
          <Link to="/carrito" aria-label="Carrito" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-accent/30">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-semibold text-primary-foreground shadow-gold">
                {count}
              </span>
            )}
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menú"><Menu className="h-5 w-5" /></Button>
        </div>
      </div>
    </header>
  );
}
