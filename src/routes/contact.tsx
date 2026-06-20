import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { HumanCheck, useHumanCheck } from "@/components/site/HumanCheck";
import { checkGuard, nameRule, emailRule, phoneOptional, messageRule } from "@/lib/anti-spam";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hilaire Multi-Services" },
      { name: "description", content: "Contactez Hilaire Multi-Services : téléphone, email, formulaire. Réponse sous 24h ouvrées." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: nameRule,
  email: emailRule,
  phone: phoneOptional,
  message: messageRule.refine((v) => v.trim().length >= 10, "Message trop court"),
});

const THROTTLE_KEY = "hms_contact_last";
const THROTTLE_MS = 30_000;

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const human = useHumanCheck();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const last = Number(localStorage.getItem(THROTTLE_KEY) ?? 0);
    if (Date.now() - last < THROTTLE_MS) {
      toast.error("Merci de patienter quelques secondes avant un nouvel envoi.");
      return;
    }
    const guard = checkGuard({
      honeypot: human.honeypot, startedAt: human.startedAt,
      captcha: human.captcha, captchaInput: human.captchaInput,
    });
    if (!guard.ok) { toast.error(guard.reason); human.regenerate(); return; }

    const parsed = schema.safeParse({ name, email, phone, message });
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Champs invalides"); return; }
    setSending(true);
    const { error } = await supabase.from("quotes").insert({
      service: "Contact",
      estimated_price: 0,
      full_name: parsed.data.name,
      email: parsed.data.email,
      phone: phone || null,
      message: parsed.data.message,
    });
    setSending(false);
    if (error) { toast.error("Erreur. Réessayez."); return; }
    localStorage.setItem(THROTTLE_KEY, String(Date.now()));
    toast.success("Message envoyé ! Nous vous répondons sous 24h.");
    setName(""); setEmail(""); setPhone(""); setMessage("");
    human.regenerate();
  }

  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Contact</div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">Parlons de votre projet.</h1>
          <p className="text-navy-foreground/80 max-w-2xl text-lg">Une question, un devis personnalisé, une demande sur-mesure ? Notre équipe vous répond sous 24h ouvrées.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { I: Phone, t: "Téléphone", v: "01 23 45 67 89", d: "Lun-Ven 8h-19h · Sam 9h-13h" },
              { I: Mail, t: "Email", v: "contact@hilairemultiservices.fr", d: "Réponse sous 24h" },
              { I: MapPin, t: "Zone", v: "Île-de-France", d: "Paris & 7 départements" },
              { I: Clock, t: "Délai", v: "24 à 48h", d: "Pour toute première intervention" },
            ].map(({ I, t, v, d }) => (
              <Card key={t} className="p-5 flex items-start gap-4 border-border/60">
                <div className="size-11 rounded-xl bg-secondary/10 grid place-items-center flex-shrink-0">
                  <I className="size-5 text-secondary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{t}</div>
                  <div className="font-display text-lg font-semibold">{v}</div>
                  <div className="text-xs text-muted-foreground">{d}</div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="lg:col-span-2 p-8 border-border/60">
            <h2 className="font-display text-2xl mb-6">Envoyez-nous un message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cn" className="mb-1.5 block">Nom *</Label>
                  <Input id="cn" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
                </div>
                <div>
                  <Label htmlFor="ce" className="mb-1.5 block">Email *</Label>
                  <Input id="ce" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} />
                </div>
              </div>
              <div>
                <Label htmlFor="cp" className="mb-1.5 block">Téléphone</Label>
                <Input id="cp" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} />
              </div>
              <div>
                <Label htmlFor="cm" className="mb-1.5 block">Votre message *</Label>
                <Textarea id="cm" value={message} onChange={(e) => setMessage(e.target.value)} required maxLength={1000} rows={6} />
              </div>
              <HumanCheck state={human} />
              <Button type="submit" disabled={sending} className="bg-gold-gradient text-navy font-semibold h-12 px-8">
                {sending ? "Envoi…" : "Envoyer le message"}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </SiteLayout>
  );
}
