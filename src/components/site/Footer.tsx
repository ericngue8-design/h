import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground mt-24">
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="size-11 rounded-xl bg-gold-gradient grid place-items-center font-display text-navy font-bold text-lg">H</div>
            <div className="font-display text-lg font-bold">HMS</div>
          </div>
          <p className="text-sm text-navy-foreground/70 leading-relaxed">
            Hilaire Multi-Services — Services à la personne et entretien premium. Élégance, rigueur et confiance depuis nos débuts.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" className="size-9 grid place-items-center rounded-full border border-navy-foreground/20 hover:bg-gold hover:text-navy hover:border-gold transition"><Facebook className="size-4" /></a>
            <a href="#" className="size-9 grid place-items-center rounded-full border border-navy-foreground/20 hover:bg-gold hover:text-navy hover:border-gold transition"><Instagram className="size-4" /></a>
            <a href="#" className="size-9 grid place-items-center rounded-full border border-navy-foreground/20 hover:bg-gold hover:text-navy hover:border-gold transition"><Linkedin className="size-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-gold font-display text-base mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-navy-foreground/80">
            <li><Link to="/services" className="hover:text-gold">Nos services</Link></li>
            <li><Link to="/zones" className="hover:text-gold">Zones desservies</Link></li>
            <li><Link to="/about" className="hover:text-gold">À propos</Link></li>
            <li><Link to="/blog" className="hover:text-gold">Blog & conseils</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-display text-base mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-navy-foreground/80">
            <li>Ménage premium</li>
            <li>Repassage à domicile</li>
            <li>Nettoyage vitres & fin de chantier</li>
            <li>Garde d'enfants & seniors</li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-display text-base mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-navy-foreground/80">
            <li className="flex items-start gap-2"><MapPin className="size-4 text-gold mt-0.5" /> Île-de-France & alentours</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> 01 23 45 67 89</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> contact@hilairemultiservices.fr</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row justify-between text-xs text-navy-foreground/60">
          <span>© {new Date().getFullYear()} Hilaire Multi-Services. Tous droits réservés.</span>
          <span>Agréé services à la personne · Crédit d'impôt 50%</span>
        </div>
      </div>
    </footer>
  );
}
