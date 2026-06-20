import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/lib/hms-data";
import { ArrowRight, Calendar } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & conseils — Hilaire Multi-Services" },
      { name: "description", content: "Astuces ménage, conseils d'entretien, fiscalité des services à la personne : nos articles experts." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Blog & conseils</div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 max-w-3xl">L'expertise HMS, en accès libre.</h1>
          <p className="text-navy-foreground/80 max-w-2xl text-lg">Astuces concrètes, guides fiscaux et bonnes pratiques pour entretenir votre intérieur durablement.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {BLOG_POSTS.map((p) => (
            <Card key={p.slug} className="p-7 hover:shadow-elegant transition group cursor-pointer border-border/60">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="bg-gold/15 text-primary border-gold/30">{p.category}</Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="size-3" /> {p.date}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3 group-hover:text-secondary transition">{p.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{p.excerpt}</p>
              <span className="text-sm font-semibold text-secondary flex items-center gap-1.5 group-hover:gap-3 transition-all">
                Lire l'article <ArrowRight className="size-4" />
              </span>
            </Card>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
