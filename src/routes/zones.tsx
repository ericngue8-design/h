import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone } from "lucide-react";
import { ZONES } from "@/lib/hms-data";

export const Route = createFileRoute("/zones")({
  head: () => ({
    meta: [
      { title: "Zones desservies — Hilaire Multi-Services" },
      { name: "description", content: "HMS intervient à Paris et dans toute l'Île-de-France. Vérifiez si votre commune est desservie." },
    ],
  }),
  component: ZonesPage,
});

function ZonesPage() {
  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Zones d'intervention</div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">Paris & toute l'Île-de-France.</h1>
          <p className="text-navy-foreground/80 max-w-2xl text-lg">Nos équipes interviennent dans 8 départements. Délai moyen de prise en charge&nbsp;: 48h.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ZONES.map((z) => (
            <Card key={z.id} className="p-6 hover:shadow-elegant transition border-border/60">
              <MapPin className="size-7 text-gold mb-3" />
              <h3 className="font-display text-lg font-semibold mb-1">{z.label}</h3>
              <div className="text-xs text-muted-foreground mb-4">Code postal : {z.postalPrefix}xxx</div>
              <div className="flex items-center gap-2 text-xs text-secondary"><Clock className="size-3.5" /> Délai 24-48h</div>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-10 bg-cream border-border/60 text-center">
          <Phone className="size-10 text-secondary mx-auto mb-3" />
          <h3 className="font-display text-2xl mb-2">Votre commune n'apparaît pas&nbsp;?</h3>
          <p className="text-muted-foreground mb-5">Contactez-nous, nous étudions chaque demande au cas par cas.</p>
          <Button asChild className="bg-primary text-primary-foreground"><Link to="/contact">Nous contacter</Link></Button>
        </Card>
      </section>
    </SiteLayout>
  );
}
