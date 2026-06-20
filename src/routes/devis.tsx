import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useMemo, useState } from "react";
import { SERVICES, FREQUENCIES, ZONES, computeQuote } from "@/lib/hms-data";
import { CheckCircle2, Sparkles, Receipt, BadgePercent } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { HumanCheck, useHumanCheck } from "@/components/site/HumanCheck";
import { checkGuard, nameRule, emailRule, phoneOptional, messageRule } from "@/lib/anti-spam";

export const Route = createFileRoute("/devis")({
  head: () => ({
    meta: [
      { title: "Devis instantané — Hilaire Multi-Services" },
      { name: "description", content: "Calculez en direct le tarif de votre prestation HMS selon le service, la surface, la fréquence et votre zone géographique." },
      { property: "og:title", content: "Devis instantané — HMS" },
    ],
  }),
  component: DevisPage,
});

const schema = z.object({
  full_name: nameRule,
  email: emailRule,
  phone: phoneOptional,
  message: messageRule.optional().or(z.literal("")),
});

const THROTTLE_KEY = "hms_devis_last";
const THROTTLE_MS = 30_000;

function DevisPage() {
  const [serviceId, setServiceId] = useState<string>("menage");
  const [surface, setSurface] = useState<number>(60);
  const [frequencyId, setFrequencyId] = useState<string>("hebdo");
  const [zoneId, setZoneId] = useState<string>("paris");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const human = useHumanCheck();

  const quote = useMemo(
    () => computeQuote({ serviceId, surface, frequencyId, zoneId }),
    [serviceId, surface, frequencyId, zoneId]
  );

  const service = SERVICES.find((s) => s.id === serviceId)!;
  const showSurface = service.basePerM2 > 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Throttle
    const last = Number(localStorage.getItem(THROTTLE_KEY) ?? 0);
    if (Date.now() - last < THROTTLE_MS) {
      toast.error("Merci de patienter quelques secondes avant un nouvel envoi.");
      return;
    }

    // Anti-bot guard
    const guard = checkGuard({
      honeypot: human.honeypot,
      startedAt: human.startedAt,
      captcha: human.captcha,
      captchaInput: human.captchaInput,
    });
    if (!guard.ok) { toast.error(guard.reason); human.regenerate(); return; }

    const parsed = schema.safeParse({ full_name: name, email, phone, message });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Champs invalides");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("quotes").insert({
      service: service.label,
      surface: showSurface ? surface : null,
      frequency: FREQUENCIES.find((f) => f.id === frequencyId)?.label,
      zone: ZONES.find((z) => z.id === zoneId)?.label,
      estimated_price: quote.total,
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      message: parsed.data.message || null,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Une erreur est survenue. Réessayez.");
      return;
    }
    localStorage.setItem(THROTTLE_KEY, String(Date.now()));
    toast.success("Devis envoyé ! Nous vous recontactons sous 24h.");
    setName(""); setEmail(""); setPhone(""); setMessage("");
    human.regenerate();
  }

  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Devis instantané</div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-3 max-w-3xl">Votre tarif, calculé en direct.</h1>
          <p className="text-navy-foreground/80 max-w-2xl">Aucune création de compte. Le crédit d'impôt 50% est appliqué automatiquement.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* CALCULATOR */}
          <Card className="lg:col-span-3 p-8 border-border/60">
            <h2 className="font-display text-2xl mb-6 flex items-center gap-2"><Sparkles className="size-5 text-gold" /> Configurez votre prestation</h2>

            <div className="space-y-6">
              <div>
                <Label className="mb-2 block">Service</Label>
                <Select value={serviceId} onValueChange={setServiceId}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((s) => <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {showSurface && (
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Surface à traiter</Label>
                    <span className="text-sm font-semibold text-secondary">{surface} m²</span>
                  </div>
                  <Slider value={[surface]} onValueChange={([v]) => setSurface(v)} min={10} max={300} step={5} />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>10 m²</span><span>300 m²</span></div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Fréquence</Label>
                  <Select value={frequencyId} onValueChange={setFrequencyId}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {FREQUENCIES.map((f) => <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Zone</Label>
                  <Select value={zoneId} onValueChange={setZoneId}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ZONES.map((z) => <SelectItem key={z.id} value={z.id}>{z.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 pt-8 border-t border-border space-y-4">
              <h3 className="font-display text-lg">Recevoir le devis par email</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="n" className="mb-1.5 block">Nom complet *</Label>
                  <Input id="n" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
                </div>
                <div>
                  <Label htmlFor="e" className="mb-1.5 block">Email *</Label>
                  <Input id="e" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} />
                </div>
              </div>
              <div>
                <Label htmlFor="p" className="mb-1.5 block">Téléphone</Label>
                <Input id="p" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} />
              </div>
              <div>
                <Label htmlFor="m" className="mb-1.5 block">Précisions (facultatif)</Label>
                <Textarea id="m" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={3} />
              </div>
              <HumanCheck state={human} />
              <Button type="submit" disabled={submitting} className="w-full bg-gold-gradient text-navy h-12 font-semibold">
                {submitting ? "Envoi…" : "Recevoir mon devis"}
              </Button>
            </form>
          </Card>

          {/* SUMMARY */}
          <div className="lg:col-span-2">
            <Card className="p-8 sticky top-24 bg-hero text-navy-foreground border-gold/30 shadow-elegant">
              <div className="text-xs uppercase tracking-widest text-gold mb-2">Estimation en temps réel</div>
              <h3 className="font-display text-2xl mb-6">{service.label}</h3>

              <div className="space-y-3 text-sm border-b border-navy-foreground/20 pb-5 mb-5">
                {showSurface && <Row k="Surface" v={`${surface} m²`} />}
                <Row k="Fréquence" v={FREQUENCIES.find((f) => f.id === frequencyId)?.label ?? ""} />
                <Row k="Zone" v={ZONES.find((z) => z.id === zoneId)?.label ?? ""} />
                <Row k="Durée estimée" v={`${quote.hours}h`} />
              </div>

              <div className="flex items-end justify-between mb-2">
                <span className="text-sm text-navy-foreground/70">Tarif intervention</span>
                <span className="text-2xl font-display font-bold">{quote.total} €</span>
              </div>
              <div className="flex items-end justify-between mb-5 pb-5 border-b border-navy-foreground/20">
                <span className="text-sm flex items-center gap-1.5 text-gold"><BadgePercent className="size-4" /> Après crédit d'impôt 50%</span>
                <span className="text-3xl font-display font-bold text-gold">{quote.afterTaxCredit} €</span>
              </div>

              <ul className="space-y-2 text-xs text-navy-foreground/80">
                <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold" /> Sans engagement</li>
                <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold" /> Matériel & produits inclus</li>
                <li className="flex gap-2"><CheckCircle2 className="size-4 text-gold" /> Intervenant assuré</li>
              </ul>

              <Button asChild className="w-full mt-6 bg-gold-gradient text-navy font-semibold">
                <Link to="/reservation">Réserver ce créneau →</Link>
              </Button>
              <div className="text-xs text-center text-navy-foreground/60 mt-3 flex items-center justify-center gap-1">
                <Receipt className="size-3" /> Devis non contractuel
              </div>
            </Card>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between"><span className="text-navy-foreground/70">{k}</span><span className="font-medium">{v}</span></div>;
}
