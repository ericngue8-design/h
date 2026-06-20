import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Shirt,
  Droplets,
  HardHat,
  Building2,
  Baby,
  HeartHandshake,
  Trees,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Euro,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/lib/hms-data";

const iconMap = { Sparkles, Shirt, Droplets, HardHat, Building2, Baby, HeartHandshake, Trees };

const SERVICE_DETAILS: Record<string, { included: string[]; process: string[]; faq: { q: string; a: string }[] }> = {
  menage: {
    included: ["Dépoussiérage complet", "Aspirateur & serpillière", "Sanitaires & cuisine", "Vidage des poubelles", "Changement de literie sur demande"],
    process: ["Visite ou devis en ligne", "Choix de la fréquence", "Affectation d'un intervenant dédié", "Suivi qualité régulier"],
    faq: [{ q: "Faut-il fournir les produits ?", a: "Non, nous apportons tout le matériel et des produits éco-responsables." }],
  },
  repassage: {
    included: ["Chemises, pantalons, robes", "Linge de maison", "Pliage et rangement", "Détachage léger"],
    process: ["Estimation au panier", "Prise en charge à domicile", "Restitution sous 48h"],
    faq: [{ q: "Repassez-vous les pièces délicates ?", a: "Oui, soie et laine selon recommandations d'entretien." }],
  },
  vitres: {
    included: ["Vitres intérieures & extérieures", "Encadrements et rebords", "Miroirs", "Vérandas"],
    process: ["Mesure des surfaces vitrées", "Devis instantané", "Intervention sécurisée"],
    faq: [{ q: "Travaillez-vous en hauteur ?", a: "Oui, jusqu'au R+2 avec matériel certifié." }],
  },
  chantier: {
    included: ["Dépoussiérage total", "Décollage de résidus de peinture/colle", "Nettoyage des sols", "Sanitaires & cuisines"],
    process: ["Visite technique gratuite", "Devis détaillé sous 24h", "Équipe dédiée sur site"],
    faq: [{ q: "Délai d'intervention ?", a: "Sous 5 jours ouvrés en moyenne." }],
  },
  bureaux: {
    included: ["Sols, bureaux, salles de réunion", "Sanitaires & espaces communs", "Vidage des corbeilles", "Réapprovisionnement consommables"],
    process: ["Audit gratuit des locaux", "Contrat sur mesure", "Reporting mensuel"],
    faq: [{ q: "Interventions en dehors des heures de bureau ?", a: "Oui, matin tôt ou soirée selon vos besoins." }],
  },
  "garde-enfants": {
    included: ["Sortie d'école", "Aide aux devoirs", "Préparation des repas", "Activités d'éveil"],
    process: ["Entretien préalable", "Sélection de l'intervenant", "Période d'essai"],
    faq: [{ q: "Vos intervenants sont-ils diplômés ?", a: "Oui, CAP Petite Enfance ou équivalent, vérifiés." }],
  },
  seniors: {
    included: ["Accompagnement courses & RDV", "Aide aux repas", "Compagnie & lecture", "Présence rassurante"],
    process: ["Évaluation des besoins à domicile", "Plan d'accompagnement", "Coordination famille"],
    faq: [{ q: "Êtes-vous agréés SAP ?", a: "Oui, ce qui ouvre droit au crédit d'impôt 50%." }],
  },
  jardinage: {
    included: ["Tonte de pelouse", "Taille de haies", "Désherbage", "Ramassage de feuilles"],
    process: ["Visite du jardin", "Devis instantané", "Intervention saisonnière ou ponctuelle"],
    faq: [{ q: "Évacuez-vous les déchets verts ?", a: "Oui, inclus dans la prestation." }],
  },
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services — Hilaire Multi-Services" },
      { name: "description", content: "Découvrez nos prestations de services à la personne et entretien premium : ménage, repassage, garde, jardinage, fin de chantier." },
      { property: "og:title", content: "Nos services — HMS" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = SERVICES.find((s) => s.id === selectedId);
  const SelectedIcon = selected ? iconMap[selected.icon as keyof typeof iconMap] : null;
  const details = selected ? SERVICE_DETAILS[selected.id] : null;

  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Nos services</div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 max-w-3xl">Une prestation pour chaque besoin du quotidien.</h1>
          <p className="text-navy-foreground/80 max-w-2xl text-lg">Du ménage hebdomadaire à la remise en état après chantier, nos équipes formées interviennent avec rigueur, discrétion et matériel professionnel.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <Card
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className="p-8 hover:shadow-elegant hover:-translate-y-0.5 transition-all border-border/60 cursor-pointer group"
              >
                <div className="flex items-start gap-5">
                  <div className="size-14 rounded-2xl bg-secondary/10 grid place-items-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <Icon className="size-7 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-2xl font-semibold">{s.label}</h3>
                      <ArrowRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-muted-foreground mb-4">{s.desc}</p>
                    <ul className="space-y-1.5 mb-5 text-sm">
                      <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold mt-0.5" /> Intervenant formé & assuré</li>
                      <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold mt-0.5" /> Matériel et produits fournis</li>
                      <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold mt-0.5" /> Crédit d'impôt 50%</li>
                    </ul>
                    <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
                      <Button variant="outline" size="sm" onClick={() => setSelectedId(s.id)}>
                        Voir détails
                      </Button>
                      <Button asChild size="sm" className="bg-primary text-primary-foreground">
                        <Link to="/reservation">Réserver</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selected && SelectedIcon && details && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="size-14 rounded-2xl bg-secondary/10 grid place-items-center">
                    <SelectedIcon className="size-7 text-secondary" />
                  </div>
                  <div>
                    <DialogTitle className="font-display text-2xl">{selected.label}</DialogTitle>
                    <DialogDescription>{selected.desc}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-3 my-4">
                <div className="rounded-lg border border-border p-3 text-center">
                  <Euro className="size-4 mx-auto mb-1 text-gold" />
                  <div className="text-xs text-muted-foreground">À partir de</div>
                  <div className="font-semibold">{selected.baseHour}€/h</div>
                </div>
                <div className="rounded-lg border border-border p-3 text-center">
                  <Clock className="size-4 mx-auto mb-1 text-gold" />
                  <div className="text-xs text-muted-foreground">Durée min.</div>
                  <div className="font-semibold">1 h</div>
                </div>
                <div className="rounded-lg border border-border p-3 text-center">
                  <ShieldCheck className="size-4 mx-auto mb-1 text-gold" />
                  <div className="text-xs text-muted-foreground">Garantie</div>
                  <div className="font-semibold">Satisfait</div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Badge variant="secondary">Inclus</Badge> Ce que comprend la prestation
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-1.5 text-sm">
                    {details.included.map((i) => (
                      <li key={i} className="flex gap-2"><CheckCircle2 className="size-4 text-gold mt-0.5 flex-shrink-0" /> {i}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Badge variant="secondary">Process</Badge> Comment ça se passe
                  </h4>
                  <ol className="space-y-1.5 text-sm">
                    {details.process.map((p, idx) => (
                      <li key={p} className="flex gap-3">
                        <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs grid place-items-center flex-shrink-0 font-semibold">{idx + 1}</span>
                        {p}
                      </li>
                    ))}
                  </ol>
                </div>

                {details.faq.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Badge variant="secondary">FAQ</Badge>
                    </h4>
                    {details.faq.map((f) => (
                      <div key={f.q} className="text-sm mb-2">
                        <div className="font-medium">{f.q}</div>
                        <div className="text-muted-foreground">{f.a}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4 border-t border-border mt-4">
                <Button asChild variant="outline" className="flex-1">
                  <Link to="/devis">Obtenir un devis</Link>
                </Button>
                <Button asChild className="flex-1 bg-gold-gradient text-navy font-semibold">
                  <Link to="/reservation">Réserver maintenant</Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
