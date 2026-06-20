import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Shirt, Droplets, HardHat, Building2, Baby, HeartHandshake, Trees, ShieldCheck, Star, Clock, BadgeCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/hms-data";

const iconMap = { Sparkles, Shirt, Droplets, HardHat, Building2, Baby, HeartHandshake, Trees };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hilaire Multi-Services — Services à domicile premium" },
      { name: "description", content: "Ménage, repassage, garde d'enfants, entretien de bureaux. Devis instantané, réservation en ligne, crédit d'impôt 50%." },
      { property: "og:title", content: "Hilaire Multi-Services — Excellence & Confiance" },
      { property: "og:description", content: "Services à la personne premium en Île-de-France." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero text-navy-foreground">
        <div className="absolute inset-0 opacity-20 pointer-events-none hidden md:block">
          <div className="absolute -top-32 -right-32 size-96 rounded-full bg-gold/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-secondary/40 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 py-24 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-foreground/10 border border-gold/30 text-xs uppercase tracking-widest mb-6">
                <Star className="size-3.5 text-gold" /> Excellence & Confiance
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05] mb-6">
                Des services <span className="text-gold">à la hauteur</span> de votre intérieur.
              </h1>
              <p className="text-lg text-navy-foreground/80 max-w-xl mb-8 leading-relaxed">
                Hilaire Multi-Services prend soin de votre quotidien — ménage, repassage, garde d'enfants, entretien — avec la rigueur d'un service haut de gamme parisien.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-gold-gradient text-navy hover:opacity-90 font-semibold text-base h-12 px-7">
                  <Link to="/devis">Devis instantané gratuit <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 h-12 px-7">
                  <Link to="/reservation">Réserver en ligne</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-6 mt-10 text-sm text-navy-foreground/70">
                <span className="flex items-center gap-2"><BadgeCheck className="size-4 text-gold" /> Agréé services à la personne</span>
                <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-gold" /> Personnel formé & assuré</span>
                <span className="flex items-center gap-2"><Star className="size-4 text-gold" /> 4.9/5 — 320+ clients</span>
              </div>
            </div>

            <div className="relative">
              <Card className="p-8 bg-card text-card-foreground shadow-elegant border-gold/20">
                <div className="text-xs uppercase tracking-widest text-secondary mb-2">Estimation rapide</div>
                <h3 className="font-display text-2xl mb-4">Combien coûte mon service&nbsp;?</h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Calcul en direct selon surface & fréquence",
                    "Prix tout compris, sans engagement",
                    "Crédit d'impôt 50% appliqué automatiquement",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="size-5 text-secondary flex-shrink-0 mt-0.5" /> {t}
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11">
                  <Link to="/devis">Obtenir mon devis →</Link>
                </Button>
                <div className="text-xs text-muted-foreground text-center mt-4">Sans création de compte · Résultat immédiat</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-widest text-secondary mb-3">Nos prestations</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Un service, un standard&nbsp;: l'excellence.</h2>
          <p className="text-muted-foreground">Huit prestations cœur de métier, exécutées avec soin par notre équipe formée.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <Card key={s.id} className="p-6 hover:shadow-elegant transition-all hover:-translate-y-1 group border-border/60">
                <div className="size-12 rounded-xl bg-secondary/10 grid place-items-center mb-4 group-hover:bg-gold/20 transition">
                  <Icon className="size-6 text-secondary group-hover:text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{s.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg"><Link to="/services">Voir tous les services →</Link></Button>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-cream py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-widest text-secondary mb-3">Comment ça marche</div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Trois étapes, zéro friction.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Estimation immédiate", d: "Renseignez votre besoin en 30 secondes. Le tarif s'affiche en direct." },
              { n: "02", t: "Choix d'un créneau", d: "Sélectionnez une date et un horaire parmi les disponibilités en temps réel." },
              { n: "03", t: "Intervention soignée", d: "Notre intervenant arrive ponctuellement, avec le matériel adéquat." },
            ].map((s) => (
              <Card key={s.n} className="p-8 bg-card relative overflow-hidden">
                <div className="absolute -top-6 -right-6 text-8xl font-display font-bold text-gold/20 select-none">{s.n}</div>
                <h3 className="font-display text-xl font-semibold mb-3 relative">{s.t}</h3>
                <p className="text-muted-foreground relative">{s.d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-secondary mb-3">Ils nous font confiance</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Une exigence partagée.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: "Camille R.", c: "Paris 16e", t: "Service impeccable, ponctuel et discret. On retrouve son appartement comme neuf." },
            { n: "Jérôme L.", c: "Neuilly-sur-Seine", t: "L'équipe HMS gère l'entretien de nos bureaux depuis 2 ans, sans une fausse note." },
            { n: "Famille D.", c: "Versailles", t: "Notre nounou est adorable et les enfants l'attendent avec impatience. Merci HMS !" },
          ].map((t) => (
            <Card key={t.n} className="p-7 border-border/60">
              <div className="flex gap-1 mb-4 text-gold">{[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-gold" />)}</div>
              <p className="text-foreground/85 italic mb-5">"{t.t}"</p>
              <div className="text-sm font-semibold">{t.n}</div>
              <div className="text-xs text-muted-foreground">{t.c}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-20">
        <div className="bg-hero text-navy-foreground rounded-3xl p-12 md:p-16 text-center shadow-elegant relative overflow-hidden">
          <div className="absolute inset-0 opacity-20"><div className="absolute top-0 right-0 size-72 rounded-full bg-gold blur-3xl" /></div>
          <Clock className="size-10 text-gold mx-auto mb-4 relative" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 relative">Prêt à confier votre intérieur à des professionnels&nbsp;?</h2>
          <p className="text-navy-foreground/80 max-w-xl mx-auto mb-8 relative">Devis instantané en moins d'une minute. Réservation immédiate. Crédit d'impôt automatique.</p>
          <div className="flex flex-wrap gap-3 justify-center relative">
            <Button asChild size="lg" className="bg-gold-gradient text-navy font-semibold"><Link to="/devis">Mon devis gratuit</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10"><Link to="/reservation">Réserver un créneau</Link></Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
