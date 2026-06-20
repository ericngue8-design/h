import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/zones", label: "Zones" },
  { to: "/about", label: "À propos" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="size-11 rounded-xl bg-gold-gradient grid place-items-center font-display text-navy font-bold text-lg shadow-soft">
            H
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold text-primary">Hilaire Multi-Services</div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">HMS — Excellence & Confiance</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md"
              activeProps={{ className: "text-primary !font-semibold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <a href="tel:+33000000000" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary">
            <Phone className="size-4" /> 01 23 45 67 89
          </a>
          <Button asChild className="bg-gold-gradient text-navy hover:opacity-90 font-semibold">
            <Link to="/devis">Devis instantané</Link>
          </Button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-foreground/80 hover:text-primary">
                {n.label}
              </Link>
            ))}
            <Button asChild className="bg-gold-gradient text-navy mt-3 font-semibold">
              <Link to="/devis" onClick={() => setOpen(false)}>Devis instantané</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
