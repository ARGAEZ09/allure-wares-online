import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, CreditCard } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { checkoutLink, waLink, PAYMENT_LINK, STORE_NAME } from "@/lib/contact";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/carrito")({
  head: () => ({
    meta: [
      ...seoMeta({
        title: "Carrito",
        description: `Revisa los productos en tu carrito y finaliza tu compra en ${STORE_NAME}.`,
        path: "/carrito",
        robots: "noindex, nofollow",
      }),
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { detailed, setQty, remove, total, count, clear } = useCart();
  const shipping = total > 250000 || total === 0 ? 0 : 15000;
  const [paymentMethod, setPaymentMethod] = useState<"contado" | "credito">("contado");
  const [installments, setInstallments] = useState<number>(3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-border/60 pb-5">
          <div>
            <h1 className="font-display text-5xl font-semibold">Tu carrito</h1>
            <p className="mt-2 text-sm text-muted-foreground">{count} {count === 1 ? "artículo" : "artículos"}</p>
          </div>
          {detailed.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clear} className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer rounded-xl transition-colors">
              <Trash2 className="mr-1.5 h-4 w-4" /> Vaciar carrito
            </Button>
          )}
        </div>

        {detailed.length === 0 ? (
          <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-border py-20 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            <p className="mt-4 font-display text-2xl">Tu carrito está vacío</p>
            <p className="mt-1 text-sm text-muted-foreground">Descubre piezas que vas a amar.</p>
            <Button asChild className="mt-6 bg-foreground text-background hover:bg-foreground/90 cursor-pointer">
              <Link to="/tienda">Ir a la tienda</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
            <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
              {detailed.map((item) => (
                <li key={item.cartId} className="flex gap-4 p-4 sm:p-6">
                  <Link to="/producto/$id" params={{ id: item.productId }} className="block h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-28">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link to="/producto/$id" params={{ id: item.productId }} className="font-medium hover:underline">{item.product.name}</Link>
                        <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 flex-wrap">
                          <span>{item.product.category}</span>
                          {item.option && (
                            <span className="rounded-full bg-accent/30 text-accent-foreground px-2 py-0.5 text-[10px] font-semibold tracking-normal normal-case">
                              {item.option}
                            </span>
                          )}
                        </p>
                      </div>
                      <p className="whitespace-nowrap font-display text-lg font-semibold">{formatPrice(item.product.price * item.qty)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border bg-background">
                        <button onClick={() => setQty(item.cartId, item.qty - 1)} className="flex h-8 w-8 items-center justify-center cursor-pointer hover:bg-accent/40 rounded-l-full"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                        <button onClick={() => setQty(item.cartId, item.qty + 1)} className="flex h-8 w-8 items-center justify-center cursor-pointer hover:bg-accent/40 rounded-r-full"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => remove(item.cartId)} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive cursor-pointer">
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

              {/* Selector de Término de Pago */}
              <div className="mt-6 border-t border-border pt-4">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
                  Método de pago / Financiamiento
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("contado")}
                    className={cn(
                      "rounded-xl border py-2 px-1 text-[11px] font-semibold text-center cursor-pointer transition-all",
                      paymentMethod === "contado"
                        ? "border-foreground bg-foreground text-background shadow-sm"
                        : "border-border bg-background hover:bg-accent/40"
                    )}
                  >
                    Pago de Contado
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("credito")}
                    className={cn(
                      "rounded-xl border py-2 px-1 text-[11px] font-semibold text-center cursor-pointer transition-all",
                      paymentMethod === "credito"
                        ? "border-foreground bg-foreground text-background shadow-sm"
                        : "border-border bg-background hover:bg-accent/40"
                    )}
                  >
                    Crédito (Cuotas)
                  </button>
                </div>

                {paymentMethod === "credito" && (
                  <div className="mt-3 bg-secondary/50 p-2.5 rounded-xl border border-border">
                    <label className="text-[10px] font-semibold text-foreground/80 block">
                      ¿En cuántas cuotas mensuales?
                    </label>
                    <div className="mt-1.5 flex gap-1.5 justify-between">
                      {[2, 3, 4, 6].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setInstallments(num)}
                          className={cn(
                            "flex-1 rounded-lg py-1 text-xs font-semibold cursor-pointer border transition-colors",
                            installments === num
                              ? "bg-foreground text-background border-foreground"
                              : "bg-background text-foreground border-border hover:bg-accent/40"
                          )}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[9px] text-muted-foreground italic">
                      *El crédito y las fechas de pago se acordarán por WhatsApp.
                    </p>
                  </div>
                )}
              </div>

              {(() => {
                const lines = detailed.map((it) => `• ${it.qty} × ${it.product.name}${it.option ? ` (${it.option})` : ""} (${formatPrice(it.product.price * it.qty)})`).join("\n");
                const paymentText = paymentMethod === "contado"
                  ? "Pago de Contado (Un solo pago)"
                  : `Crédito a cuotas (${installments} cuotas)`;
                const orderMsg = `¡Hola! Quiero hacer este pedido:\n${lines}\n\nMétodo de pago propuesto: ${paymentText}\nTotal: ${formatPrice(total + shipping)}`;
                return (
                  <div className="mt-6 flex flex-col gap-2">
                    <Button asChild size="lg" className="w-full bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 cursor-pointer">
                      <a href={checkoutLink(orderMsg)} target="_blank" rel="noopener noreferrer" onClick={() => { if (PAYMENT_LINK) clear(); }}>
                        <CreditCard className="mr-2 h-4 w-4" />
                        {PAYMENT_LINK ? "Pagar ahora" : "Finalizar compra"}
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="w-full cursor-pointer">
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
