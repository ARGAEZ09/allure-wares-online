import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products, type Category } from "@/lib/products";
import { cn } from "@/lib/utils";
import { canonicalLink, seoMeta } from "@/lib/seo";

const searchSchema = z.object({
  cat: z.enum(["zapatos", "ropa", "lociones", "audifonos", "accesorios"]).optional(),
});

export const Route = createFileRoute("/tienda")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: seoMeta({
      title: "Tienda online de zapatos, ropa, lociones y accesorios",
      description: "Explora todos los productos de Lumen: zapatos, ropa, lociones, audífonos y accesorios con atención personalizada por WhatsApp.",
      path: "/tienda",
    }),
    links: [canonicalLink("/tienda")],
  }),
  component: Tienda,
});

function Tienda() {
  const { cat } = Route.useSearch();
  const filtered = cat ? products.filter((p) => p.category === cat) : products;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Tienda</p>
          <h1 className="font-display text-5xl font-semibold">
            {cat ? categories.find((c) => c.id === cat)?.label : "Toda la colección"}
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "producto" : "productos"} disponibles.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap gap-2">
          <FilterChip active={!cat} to={{ cat: undefined as unknown as Category }}>Todos</FilterChip>
          {categories.map((c) => (
            <FilterChip key={c.id} active={cat === c.id} to={{ cat: c.id }}>{c.label}</FilterChip>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function FilterChip({ active, to, children }: { active: boolean; to: { cat?: Category }; children: React.ReactNode }) {
  return (
    <Link
      to="/tienda"
      search={to}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active ? "border-foreground bg-foreground text-background" : "border-border bg-background hover:bg-accent/30",
      )}
    >
      {children}
    </Link>
  );
}
