import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, CreditCard } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { checkoutLink, waLink, PAYMENT_LINK } from "@/lib/contact";

export const Route = createFileRoute("/carrito")({
  head: () => ({
    meta: [
      { title: "Carrito — Lumen" },
      { name: "description", content: "Revisa los productos en tu carrito y finaliza tu compra en Lumen." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { detailed, setQty, remove, total, count, clear } = useCart();
  const shipping = total > 250000 || total === 0 ? 0 : 15000;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl font-semibold">Tu carrito</h1>
        <p className="mt-2 text-muted-foreground">{count} {count === 1 ? "artículo" : "artículos"}</p>

        {detailed.length === 0 ? (
          <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-border py-20 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            <p className="mt-4 font-display text-2xl">Tu carrito está vacío</p>
            <p className="mt-1 text-sm text-muted-foreground">Descubre piezas que vas a amar.</p>
            <Button asChild className="mt-6 bg-foreground text-background hover:bg-foreground/90">
              <Link to="/tienda">Ir a la tienda</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
            <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
              {detailed.map((item) => (
                <li key={item.id} className="flex gap-4 p-4 sm:p-6">
                  <Link to="/producto/$id" params={{ id: item.id }} className="block h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-28">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link to="/producto/$id" params={{ id: item.id }} className="font-medium hover:underline">{item.product.name}</Link>
                        <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{item.product.category}</p>
                      </div>
                      <p className="whitespace-nowrap font-display text-lg font-semibold">{formatPrice(item.product.price * item.qty)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button onClick={() => setQty(item.id, item.qty - 1)} className="flex h-8 w-8 items-center justify-center"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button onClick={() => setQty(item.id, item.qty + 1)} className="flex h-8 w-8 items-center justify-center"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => remove(item.id)} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-3.5 w-3.5" /> Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-elegant">
              <h2 className="font-display text-2xl font-semibold">Resumen</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(total)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Envío</dt><dd>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</dd></div>
                <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd className="font-display text-xl">{formatPrice(total + shipping)}</dd></div>
              </dl>
              {(() => {
                const lines = detailed.map((it) => `• ${it.qty} × ${it.product.name} (${formatPrice(it.product.price * it.qty)})`).join("\n");
                const orderMsg = `¡Hola! Quiero hacer este pedido:\n${lines}\n\nTotal: ${formatPrice(total + shipping)}`;
                return (
                  <div className="mt-6 flex flex-col gap-2">
                    <Button asChild size="lg" className="w-full bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
                      <a href={checkoutLink(orderMsg)} target="_blank" rel="noopener noreferrer" onClick={() => { if (PAYMENT_LINK) clear(); }}>
                        <CreditCard className="mr-2 h-4 w-4" />
                        {PAYMENT_LINK ? "Pagar ahora" : "Finalizar compra"}
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="w-full">
                      <a href={waLink(orderMsg)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" /> Coordinar por WhatsApp
                      </a>
                    </Button>
                  </div>
                );
              })()}
              <p className="mt-3 text-center text-xs text-muted-foreground">Pago seguro · Devolución gratuita 30 días</p>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
