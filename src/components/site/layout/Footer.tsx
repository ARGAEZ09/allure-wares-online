import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, MessageCircle } from "lucide-react";
import { waLink, igLink, WHATSAPP_NUMBER, STORE_NAME, STORE_EMAIL, STORE_DESCRIPTION } from "@/lib/contact";

export function Footer() {
  return (
    <footer id="contacto" className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-gold-gradient" />
            <span className="font-display text-2xl font-semibold">{STORE_NAME}<span className="text-gold">.</span></span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {STORE_DESCRIPTION}
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/70">Tienda</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/tienda" className="hover:text-foreground">Todos los productos</Link></li>
            <li><Link to="/tienda" search={{ cat: "zapatos" }} className="hover:text-foreground">Zapatos</Link></li>
            <li><Link to="/tienda" search={{ cat: "ropa" }} className="hover:text-foreground">Ropa</Link></li>
            <li><Link to="/tienda" search={{ cat: "audifonos" }} className="hover:text-foreground">Audífonos</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/70">Compañía</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Sobre nosotros</li>
            <li>Envíos y devoluciones</li>
            <li>Preguntas frecuentes</li>
            <li>Términos y condiciones</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/70">Síguenos</h4>
          <div className="mt-4 flex gap-3">
            <a href={igLink()} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2 transition-colors hover:bg-accent/30"><Instagram className="h-4 w-4" /></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-full border border-border p-2 transition-colors hover:bg-accent/30"><MessageCircle className="h-4 w-4" /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2 transition-colors hover:bg-accent/30"><Facebook className="h-4 w-4" /></a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="rounded-full border border-border p-2 transition-colors hover:bg-accent/30"><Twitter className="h-4 w-4" /></a>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{STORE_EMAIL}<br />+{WHATSAPP_NUMBER.slice(0,2)} {WHATSAPP_NUMBER.slice(2,5)} {WHATSAPP_NUMBER.slice(5,8)} {WHATSAPP_NUMBER.slice(8)}</p>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {STORE_NAME}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
