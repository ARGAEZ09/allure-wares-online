import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, Check, MessageCircle, CreditCard } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { products, formatPrice } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { checkoutLink, waLink, PAYMENT_LINK, STORE_NAME } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { canonicalLink, seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/producto/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seoMeta({
          title: loaderData.product.name,
          description: loaderData.product.description,
          path: `/producto/${loaderData.product.id}`,
          image: loaderData.product.image,
          type: "product",
          keywords: [loaderData.product.name, loaderData.product.category, STORE_NAME, "comprar online", "Colombia"],
        })
      : [],
    links: loaderData ? [canonicalLink(`/producto/${loaderData.product.id}`)] : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-4xl font-semibold">Producto no encontrado</h1>
        <Link to="/tienda" className="mt-6 inline-block text-sm underline">Volver a la tienda</Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-4xl font-semibold">Algo salió mal</h1>
      </div>
    </div>
  ),
  component: ProductPage,
});

const getOptionsForCategory = (category: string) => {
  switch (category) {
    case "zapatos":
      return ["Talla 37", "Talla 38", "Talla 39", "Talla 40", "Talla 41", "Talla 42"];
    case "ropa":
      return ["Talla S", "Talla M", "Talla L", "Talla XL"];
    case "lociones":
      return ["Presentación 50ml", "Presentación 100ml"];
    default:
      return [];
  }
};

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(product.stock > 0 ? 1 : 0);
  
  const options = getOptionsForCategory(product.category);
  const [selectedOption, setSelectedOption] = useState<string>(options[0] || "");

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/tienda" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Volver a la tienda
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-muted">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" width={800} height={800} />
          </div>
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{product.category}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">{product.name}</h1>
            <p className="mt-4 font-display text-3xl font-semibold">{formatPrice(product.price)}</p>
            
            {/* Indicador de Stock */}
            <div className="mt-3 text-sm">
              {product.stock === 0 ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-destructive bg-destructive/10 px-3 py-1 rounded-full border border-destructive/20">
                  <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
                  Agotado temporalmente
                </span>
              ) : product.stock <= 3 ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/20 px-3 py-1 rounded-full border border-amber-200/50">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  ¡Últimas {product.stock} unidades!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-200/50">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Disponible ({product.stock} unidades)
                </span>
              )}
            </div>

            <p className="mt-5 text-muted-foreground">{product.description}</p>

            {options.length > 0 && (
              <div className="mt-6 border-t border-border/60 pt-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {product.category === "lociones" ? "Presentación disponible" : "Seleccionar Talla"}
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedOption(opt)}
                      className={cn(
                        "rounded-xl border px-4 py-2 text-sm font-medium transition-all cursor-pointer",
                        selectedOption === opt
                          ? "border-foreground bg-foreground text-background shadow-sm"
                          : "border-border bg-background hover:bg-accent/40"
                      )}
                    >
                      {opt.replace("Talla ", "").replace("Presentación ", "")}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-border bg-background">
                <button 
                  onClick={() => setQty((q) => Math.max(product.stock > 0 ? 1 : 0, q - 1))} 
                  className="h-10 w-10 text-lg cursor-pointer hover:bg-accent/40 rounded-l-full disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={product.stock === 0 || qty <= 1}
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button 
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))} 
                  className="h-10 w-10 text-lg cursor-pointer hover:bg-accent/40 rounded-r-full disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={product.stock === 0 || qty >= product.stock}
                >
                  +
                </button>
              </div>
              <Button
                size="lg"
                onClick={() => {
                  add(product.id, qty, selectedOption || undefined);
                  toast.success("Añadido al carrito", {
                    description: `${qty} × ${product.name}${selectedOption ? ` (${selectedOption})` : ""}`,
                  });
                }}
                disabled={product.stock === 0 || qty === 0}
                className="flex-1 bg-foreground text-background hover:bg-foreground/90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="mr-2 h-4 w-4" /> 
                {product.stock === 0 ? "Agotado" : "Añadir al carrito"}
              </Button>
            </div>

            {(() => {
              const orderMsg = `¡Hola! Quiero comprar:\n• ${qty} × ${product.name}${selectedOption ? ` (${selectedOption})` : ""} (${formatPrice(product.price * qty)})\nReferencia: ${product.id}`;
              return (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Button 
                    asChild={product.stock > 0} 
                    disabled={product.stock === 0}
                    size="lg" 
                    className="flex-1 bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {product.stock > 0 ? (
                      <a href={checkoutLink(orderMsg)} target="_blank" rel="noopener noreferrer">
                        <CreditCard className="mr-2 h-4 w-4" />
                        {PAYMENT_LINK ? "Comprar ahora" : "Comprar (coordinar pago)"}
                      </a>
                    ) : (
                      <span className="flex items-center justify-center">
                        <CreditCard className="mr-2 h-4 w-4" /> No disponible
                      </span>
                    )}
                  </Button>
                  <Button 
                    asChild={product.stock > 0} 
                    disabled={product.stock === 0}
                    size="lg" 
                    variant="outline" 
                    className="flex-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {product.stock > 0 ? (
                      <a href={waLink(orderMsg)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" /> Pedir por WhatsApp
                      </a>
                    ) : (
                      <span className="flex items-center justify-center">
                        <MessageCircle className="mr-2 h-4 w-4" /> Agotado
                      </span>
                    )}
                  </Button>
                </div>
              );
            })()}

            <ul className="mt-10 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Envío en 48h en todo el país</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Devolución gratuita en 30 días</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Garantía de autenticidad</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="mb-8 font-display text-3xl font-semibold">También te puede gustar</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
}
