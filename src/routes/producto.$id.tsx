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
import { checkoutLink, waLink, PAYMENT_LINK } from "@/lib/contact";

export const Route = createFileRoute("/producto/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Lumen` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} — Lumen` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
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

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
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
            <p className="mt-6 text-muted-foreground">{product.description}</p>

            <div className="mt-8 flex items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-border">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-10 w-10 text-lg">−</button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-10 w-10 text-lg">+</button>
              </div>
              <Button
                size="lg"
                onClick={() => { add(product.id, qty); toast.success("Añadido al carrito", { description: `${qty} × ${product.name}` }); }}
                className="flex-1 bg-foreground text-background hover:bg-foreground/90"
              >
                <ShoppingBag className="mr-2 h-4 w-4" /> Añadir al carrito
              </Button>
            </div>

            {(() => {
              const orderMsg = `¡Hola! Quiero comprar:\n• ${qty} × ${product.name} (${formatPrice(product.price * qty)})\nReferencia: ${product.id}`;
              return (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Button asChild size="lg" className="flex-1 bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
                    <a href={checkoutLink(orderMsg)} target="_blank" rel="noopener noreferrer">
                      <CreditCard className="mr-2 h-4 w-4" />
                      {PAYMENT_LINK ? "Comprar ahora" : "Comprar (coordinar pago)"}
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="flex-1">
                    <a href={waLink(orderMsg)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" /> Pedir por WhatsApp
                    </a>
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
