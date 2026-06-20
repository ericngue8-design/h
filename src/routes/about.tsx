import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Award, Users, Leaf, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Hilaire Multi-Services" },
      { name: "description", content: "Découvrez l'histoire et les valeurs d'Hilaire Multi-Services, votre partenaire de confiance pour les services à la personne." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Qui sommes-nous</div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Une maison de services, pensée pour durer.</h1>
          <p className="text-xl text-navy-foreground/85 leading-relaxed">
            Fondée par Hilaire, notre entreprise réunit des professionnels passionnés autour d'une idée simple&nbsp;:
            offrir aux particuliers et aux entreprises un service à la hauteur de leurs lieux de vie et de travail.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {[
            { I: Award, t: "Exigence", d: "Chaque intervention est conduite comme s'il s'agissait de notre propre intérieur." },
            { I: ShieldCheck, t: "Confiance", d: "Personnel sélectionné, formé, assuré. Discrétion absolue." },
            { I: Leaf, t: "Responsabilité", d: "Produits éco-certifiés, démarche zéro plastique inutile." },
            { I: Users, t: "Proximité", d: "Un interlocuteur unique, joignable, qui connaît votre dossier." },
          ].map(({ I, t, d }) => (
            <Card key={t} className="p-7 border-border/60">
              <I className="size-9 text-gold mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">{t}</h3>
              <p className="text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>

        <div className="prose max-w-none">
          <h2 className="font-display text-3xl mb-4">Notre histoire</h2>
          <p className="text-foreground/85 leading-relaxed mb-4">
            HMS est née d'une conviction&nbsp;: le quotidien mérite plus qu'un service générique.
            Trop d'agences livrent des prestations standardisées, sans attention au détail.
            Nous avons construit l'inverse&nbsp;: une équipe à taille humaine, formée maison,
            qui prend le temps de comprendre chaque foyer et chaque entreprise.
          </p>
          <p className="text-foreground/85 leading-relaxed">
            Aujourd'hui, Hilaire Multi-Services accompagne plus de 320 clients réguliers en Île-de-France
            — particuliers, copropriétés, indépendants et PME — avec un taux de satisfaction de 98%.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-12">
          {[
            { n: "320+", l: "Clients fidèles" },
            { n: "98%", l: "Satisfaction" },
            { n: "4.9/5", l: "Note moyenne" },
          ].map((s) => (
            <Card key={s.n} className="p-6 text-center bg-cream border-border/60">
              <div className="text-4xl font-display font-bold text-secondary">{s.n}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </Card>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
