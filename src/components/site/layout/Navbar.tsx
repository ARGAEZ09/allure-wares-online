import { Link } from "@tanstack/react-router";
import { ShoppingBag, Search, Menu, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { products, formatPrice } from "@/lib/products";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { STORE_NAME } from "@/lib/contact";

export function Navbar() {
  const { count } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProducts = searchQuery.trim() === ""
    ? []
    : products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-gold-gradient shadow-gold" />
          <span className="font-display text-2xl font-semibold tracking-tight">{STORE_NAME}<span className="text-gold">.</span></span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link to="/" className="text-foreground/70 transition-colors hover:text-foreground">Inicio</Link>
          <Link to="/tienda" className="text-foreground/70 transition-colors hover:text-foreground">Tienda</Link>
          <a href="/#categorias" className="text-foreground/70 transition-colors hover:text-foreground">Categorías</a>
          <a href="/#contacto" className="text-foreground/70 transition-colors hover:text-foreground">Contacto</a>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-1">
          {/* SEARCH MODAL */}
          <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Buscar" className="cursor-pointer">
                <Search className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-display font-semibold">Buscar productos</DialogTitle>
              </DialogHeader>
              <div className="mt-2">
                <Input
                  type="search"
                  placeholder="¿Qué estás buscando? (ej. sneakers, suéter, loción...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-base py-5 px-4"
                  autoFocus
                />
                <div className="mt-6 max-h-[350px] overflow-y-auto space-y-3 pr-1">
                  {searchQuery.trim() !== "" && filteredProducts.length === 0 && (
                    <p className="text-center text-sm text-muted-foreground py-6">
                      No se encontraron productos para "{searchQuery}"
                    </p>
                  )}
                  {searchQuery.trim() === "" && (
                    <div className="text-center py-6 text-sm text-muted-foreground">
                      <p>Escribe algo arriba para comenzar a buscar.</p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        {["Sneakers", "Suéter", "Loción", "Reloj"].map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setSearchQuery(tag)}
                            className="rounded-full border border-border px-3 py-1 text-xs hover:bg-accent/40 cursor-pointer transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {filteredProducts.map((p) => (
                    <Link
                      key={p.id}
                      to="/producto/$id"
                      params={{ id: p.id }}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-4 rounded-xl border border-border p-2.5 transition-all hover:bg-accent/40 hover:border-foreground/20 group"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate group-hover:text-gold transition-colors">{p.name}</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{p.category}</p>
                      </div>
                      <p className="text-sm font-semibold whitespace-nowrap">{formatPrice(p.price)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* CART */}
          <Link to="/carrito" aria-label="Carrito" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-accent/30">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-semibold text-primary-foreground shadow-gold">
                {count}
              </span>
            )}
          </Link>

          {/* MOBILE MENU */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden cursor-pointer" aria-label="Menú">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col justify-between p-6">
              <div>
                <SheetHeader className="text-left border-b border-border/40 pb-4">
                  <SheetTitle className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-gold-gradient shadow-gold" />
                    <span className="font-display text-2xl font-semibold tracking-tight">{STORE_NAME}<span className="text-gold">.</span></span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-5 mt-8 text-lg font-medium">
                  <Link to="/" onClick={() => setMenuOpen(false)} className="text-foreground/80 transition-colors hover:text-foreground">Inicio</Link>
                  <Link to="/tienda" onClick={() => setMenuOpen(false)} className="text-foreground/80 transition-colors hover:text-foreground">Tienda</Link>
                  <a href="/#categorias" onClick={() => setMenuOpen(false)} className="text-foreground/80 transition-colors hover:text-foreground">Categorías</a>
                  <a href="/#contacto" onClick={() => setMenuOpen(false)} className="text-foreground/80 transition-colors hover:text-foreground">Contacto</a>
                </nav>
              </div>
              <div className="border-t border-border/40 pt-4 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">{STORE_NAME} Store Premium</p>
                <p className="mt-1">Atención personalizada 24/7</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
