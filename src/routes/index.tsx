import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Instagram, Heart, Sparkles, ShieldCheck, Users, Star, Quote } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { waLink, igLink, igHandle, STORE_NAME, STORE_SLOGAN, STORE_DESCRIPTION } from "@/lib/contact";
import { useState } from "react";
import { cn } from "@/lib/utils";

const WA_HERO_MSG = "¡Hola! Vi su página y quisiera más información sobre sus productos 🙌";
const WA_CATALOG_MSG = "¡Hola! Me gustaría ver el catálogo completo de productos.";
const WA_CONTACT_MSG = "¡Hola! Quiero más información, por favor.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${STORE_NAME} — ${STORE_SLOGAN}` },
      { name: "description", content: STORE_DESCRIPTION },
      { property: "og:title", content: `${STORE_NAME} — Estilo, calidad y confianza` },
      { property: "og:description", content: STORE_DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.slice(0, 8);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState("");
  const [revComment, setRevComment] = useState("");
  const [revRating, setRevRating] = useState(5);

  const handleSendReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName || !revComment) return;
    const starsEmoji = "⭐".repeat(revRating);
    const reviewMsg = `¡Hola! Quiero dejar una reseña para la tienda:\n\n${starsEmoji} Calificación: ${revRating}/5\n💬 Opinión: "${revComment}"\n👤 Nombre: ${revName}`;
    window.location.href = waLink(reviewMsg);
    setRevName("");
    setRevComment("");
    setRevRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold-gradient blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] backdrop-blur">
              <Sparkles className="h-3 w-3 text-gold" /> {STORE_NAME} · Tienda premium
            </span>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Estilo, calidad y <em className="not-italic text-gold">confianza</em> en cada detalle.
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/75 sm:text-lg">
              {STORE_DESCRIPTION}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#25D366] text-white shadow-elegant hover:bg-[#1ebe57]">
                <a href={waLink(WA_HERO_MSG)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> Comprar ahora por WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <a href={igLink()} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" /> Ver Instagram
                </a>
              </Button>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 text-sm">
              <div><p className="font-display text-2xl font-semibold text-gold">100%</p><p className="text-white/60">Originales</p></div>
              <div><p className="font-display text-2xl font-semibold text-gold">24/7</p><p className="text-white/60">Atención</p></div>
              <div><p className="font-display text-2xl font-semibold text-gold">5★</p><p className="text-white/60">Clientes felices</p></div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gold-gradient opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-elegant">
              <img src={heroImg} alt="Cliente elegante con productos Lumen" width={1600} height={1100} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section id="nosotros" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Quiénes somos</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Un emprendimiento hecho con pasión.</h2>
            <p className="mt-6 text-muted-foreground sm:text-lg">
              {STORE_NAME} nació de una idea sencilla: ofrecer productos que enamoren, con un trato cercano y honesto.
              Empezamos compartiendo nuestras piezas favoritas por Instagram, y hoy seguimos creciendo gracias
              a la confianza de cada cliente que nos elige.
            </p>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Aquí no eres un pedido más. Te escuchamos, te asesoramos y nos aseguramos de que recibas exactamente
              lo que estás buscando.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#25D366] text-white hover:bg-[#1ebe57]">
                <a href={waLink(WA_HERO_MSG)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> Hablar con nosotros
                </a>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Heart, t: "Atención cercana", s: "Te tratamos como familia." },
              { icon: Sparkles, t: "Curaduría", s: "Lo mejor, seleccionado para ti." },
              { icon: ShieldCheck, t: "Confianza", s: "Productos originales y de calidad." },
              { icon: Users, t: "Comunidad", s: "Crecemos junto a nuestros clientes." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-border bg-secondary/40 p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground shadow-gold">
                  <f.icon className="h-5 w-5" />
                </div>
                <p className="font-semibold">{f.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{f.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATÁLOGO POR CATEGORÍAS */}
      <section id="categorias" className="bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Catálogo</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Explora nuestras categorías</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Descubre nuestra selección de productos pensados para acompañar tu estilo de vida.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.filter(c => c.id !== "audifonos").map((c) => (
              <Link key={c.id} to="/tienda" search={{ cat: c.id }} className="group relative overflow-hidden rounded-2xl bg-muted">
                <div className="aspect-[4/5]">
                  <img src={c.image} alt={c.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                  <span className="font-display text-xl font-semibold">{c.label}</span>
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-70 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 mb-8 flex items-end justify-between">
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">Productos destacados</h3>
            <Link to="/tienda" className="text-sm font-medium underline-offset-4 hover:underline">Ver todo →</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="bg-[#25D366] text-white hover:bg-[#1ebe57]">
              <a href={waLink(WA_CATALOG_MSG)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Consultar disponibilidad y precios
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Por qué elegirnos</p>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">Más que una tienda, una experiencia.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Heart, t: "Atención personalizada", s: "Te asesoramos paso a paso para que aciertes en tu compra." },
            { icon: Sparkles, t: "Productos seleccionados", s: "Cada pieza pasa por nuestro filtro de calidad y diseño." },
            { icon: ShieldCheck, t: "Precios accesibles", s: "Calidad premium sin pagar de más. Promos frecuentes." },
            { icon: MessageCircle, t: "Comunicación directa", s: "Hablas con nosotros, no con un bot. Respuesta rápida." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-elegant">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground shadow-gold">
                <f.icon className="h-6 w-6" />
              </div>
              <p className="font-display text-lg font-semibold">{f.t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{f.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Testimonios</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { n: "Camila R.", t: "Atención increíble, me ayudaron a elegir el regalo perfecto. ¡Llegó rapidísimo!" },
              { n: "Andrés P.", t: "La calidad de los zapatos superó mis expectativas. Repetiré sin duda." },
              { n: "Valentina G.", t: "Me encantó la loción y la asesoría por WhatsApp. Súper cercanos y profesionales." },
            ].map((tst) => (
              <div key={tst.n} className="relative rounded-2xl border border-border bg-background p-7 shadow-sm">
                <Quote className="absolute right-5 top-5 h-8 w-8 text-gold/30" />
                <div className="mb-3 flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-muted-foreground">“{tst.t}”</p>
                <p className="mt-5 font-semibold">{tst.n}</p>
                <p className="text-xs text-muted-foreground">Cliente verificado</p>
              </div>
            ))}
          </div>

          {/* FORMULARIO DE RESEÑA */}
          <div className="mt-12 flex flex-col items-center justify-center">
            {!showReviewForm ? (
              <Button onClick={() => setShowReviewForm(true)} variant="outline" className="border-gold/35 hover:border-gold hover:bg-gold/5 cursor-pointer rounded-xl py-5 px-6 transition-all duration-300">
                Escribir una reseña
              </Button>
            ) : (
              <form onSubmit={handleSendReview} className="w-full mt-6 max-w-lg rounded-2xl border border-border bg-card p-6 text-left shadow-elegant animate-fade-in">
                <h3 className="font-display text-2xl font-semibold mb-2 text-center">Tu opinión nos importa</h3>
                <p className="text-xs text-muted-foreground text-center mb-5">Las opiniones reales ayudan a que otros clientes confíen en nosotros.</p>
                
                {/* CALIFICACIÓN */}
                <div className="mb-4">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                    Tu Calificación
                  </label>
                  <div className="flex gap-1.5 text-gold">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRevRating(starValue)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star className={cn("h-6 w-6 transition-all", revRating >= starValue ? "fill-current scale-105" : "text-muted-foreground/30")} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* NOMBRE */}
                <div className="mb-4">
                  <label htmlFor="revName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">
                    Tu Nombre
                  </label>
                  <input
                    type="text"
                    id="revName"
                    required
                    placeholder="Ej. Juan Pérez"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>

                {/* COMENTARIO */}
                <div className="mb-6">
                  <label htmlFor="revComment" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">
                    Tu Opinión
                  </label>
                  <textarea
                    id="revComment"
                    required
                    rows={3}
                    placeholder="¿Qué te pareció el producto y el servicio?"
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none resize-none transition-colors"
                  />
                </div>

                {/* ACCIONES */}
                <div className="flex gap-3">
                  <Button type="button" variant="ghost" onClick={() => setShowReviewForm(false)} className="flex-1 cursor-pointer rounded-xl py-5">
                    Cancelar
                  </Button>
                  <Button type="submit" className="flex-1 bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 cursor-pointer rounded-xl py-5">
                    <MessageCircle className="mr-2 h-4 w-4" /> Enviar por WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CONTACTO RÁPIDO */}
      <section id="contacto" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-10 text-center text-primary-foreground sm:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-gradient opacity-30 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-[#25D366]/30 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Contacto rápido</p>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">
              Estamos listos para ayudarte a encontrar lo que buscas.
            </h2>
            <p className="mt-4 text-white/75">
              Escríbenos por WhatsApp o síguenos en Instagram. Te respondemos en minutos.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-[#25D366] text-white hover:bg-[#1ebe57]">
                <a href={waLink(WA_CONTACT_MSG)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> Escribir por WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <a href={igLink()} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" /> {igHandle()}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* FAB WHATSAPP */}
      <a
        href={waLink(WA_HERO_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elegant transition-transform hover:scale-110"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      </a>
    </div>
  );
}
