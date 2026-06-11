import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, Sparkles, Headphones } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/lib/products";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumen — Tienda premium de zapatos, ropa, lociones y accesorios" },
      { name: "description", content: "Compra zapatos, ropa, lociones, audífonos y accesorios premium con envío rápido y atención personalizada." },
      { property: "og:title", content: "Lumen — Tienda premium" },
      { property: "og:description", content: "Selección curada de productos premium para quienes valoran el detalle." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.slice(0, 8);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold-gradient blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div className="flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] backdrop-blur">
              <Sparkles className="h-3 w-3 text-gold" /> Colección Otoño 2026
            </span>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Estilo que se <em className="not-italic text-gold">siente</em>,
              detalles que <span className="italic">enamoran</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">
              Una selección cuidada de zapatos, ropa, fragancias, audio y accesorios — piezas pensadas para quienes no se conforman con lo común.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
                <Link to="/tienda">Explorar tienda <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <a href="#categorias">Ver categorías</a>
              </Button>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 text-sm">
              <div><p className="font-display text-2xl font-semibold text-gold">+5k</p><p className="text-white/60">Clientes</p></div>
              <div><p className="font-display text-2xl font-semibold text-gold">4.9★</p><p className="text-white/60">Valoración</p></div>
              <div><p className="font-display text-2xl font-semibold text-gold">48h</p><p className="text-white/60">Envío</p></div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gold-gradient opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-elegant">
              <img src={heroImg} alt="Persona elegante con bolsas de compra" width={1600} height={1100} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Truck, t: "Envío gratis", s: "En compras desde $250.000" },
            { icon: ShieldCheck, t: "Compra segura", s: "Pago 100% protegido" },
            { icon: Sparkles, t: "Productos curados", s: "Calidad garantizada" },
            { icon: Headphones, t: "Soporte 24/7", s: "Te respondemos siempre" },
          ].map((f) => (
            <div key={f.t} className="flex items-center gap-3">
              <div className="rounded-full bg-background p-2.5 shadow-sm"><f.icon className="h-5 w-5 text-gold" /></div>
              <div>
                <p className="text-sm font-semibold">{f.t}</p>
                <p className="text-xs text-muted-foreground">{f.s}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Explora</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Categorías destacadas</h2>
          </div>
          <Link to="/tienda" className="hidden text-sm font-medium underline-offset-4 hover:underline md:inline">Ver todo →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to="/tienda"
              search={{ cat: c.id }}
              className={`group relative overflow-hidden rounded-2xl bg-muted ${i === 0 ? "col-span-2 row-span-2 md:col-span-1 md:row-span-1" : ""}`}
            >
              <div className="aspect-[4/5]">
                <img src={c.image} alt={c.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                <span className="font-display text-xl font-semibold">{c.label}</span>
                <ArrowRight className="h-4 w-4 -translate-x-1 opacity-70 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Selección</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Lo más deseado</h2>
          </div>
          <Link to="/tienda" className="text-sm font-medium underline-offset-4 hover:underline">Ver toda la tienda →</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-10 text-primary-foreground sm:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-gradient opacity-30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Únete al club Lumen</h2>
            <p className="mt-4 text-white/70">
              Recibe lanzamientos exclusivos, descuentos privados y guías de estilo directamente en tu correo. Sin spam, solo lo bueno.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="tu@correo.com"
                className="h-12 flex-1 rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold"
              />
              <Button type="submit" size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">Suscribirme</Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
