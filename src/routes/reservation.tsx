import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { useEffect, useMemo, useState } from "react";
import { SERVICES, ZONES, TIME_SLOTS } from "@/lib/hms-data";
import { CheckCircle2, CalendarDays, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { HumanCheck, useHumanCheck } from "@/components/site/HumanCheck";
import { checkGuard, nameRule, emailRule, phoneRule, addressRule, messageRule } from "@/lib/anti-spam";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Réservation en ligne — Hilaire Multi-Services" },
      { name: "description", content: "Réservez votre intervention HMS en ligne. Créneaux disponibles en temps réel, confirmation immédiate." },
      { property: "og:title", content: "Réservation en ligne — HMS" },
    ],
  }),
  component: ReservationPage,
});

const schema = z.object({
  full_name: nameRule,
  email: emailRule,
  phone: phoneRule,
  address: addressRule,
  notes: messageRule.optional().or(z.literal("")),
});

const THROTTLE_KEY = "hms_resa_last";
const THROTTLE_MS = 30_000;

function ReservationPage() {
  const [serviceId, setServiceId] = useState("menage");
  const [zoneId, setZoneId] = useState("paris");
  const [date, setDate] = useState<Date | undefined>();
  const [slot, setSlot] = useState<string | null>(null);
  const [takenSlots, setTakenSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const human = useHumanCheck();

  const dateKey = date ? format(date, "yyyy-MM-dd") : null;

  // Fetch slots already booked for selected date
  useEffect(() => {
    if (!dateKey) { setTakenSlots([]); return; }
    let cancelled = false;
    setLoading(true);
    setSlot(null);
    supabase.from("bookings")
      .select("time_slot")
      .eq("booking_date", dateKey)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) { toast.error("Impossible de charger les créneaux"); setLoading(false); return; }
        setTakenSlots(data?.map((r) => r.time_slot) ?? []);
        setLoading(false);
      });
    return () => { cancelled = true; };
  }, [dateKey]);

  const availableSlots = useMemo(
    () => TIME_SLOTS.map((s) => ({ slot: s, taken: takenSlots.includes(s) })),
    [takenSlots]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !slot) { toast.error("Sélectionnez une date et un créneau"); return; }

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

    const parsed = schema.safeParse({ full_name: name, email, phone, address, notes });
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Champs invalides"); return; }

    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      service: SERVICES.find((s) => s.id === serviceId)?.label ?? serviceId,
      booking_date: dateKey!,
      time_slot: slot,
      zone: ZONES.find((z) => z.id === zoneId)?.label,
      address: parsed.data.address,
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      notes: notes || null,
    });
    setSubmitting(false);
    if (error) {
      if (error.code === "23505") {
        toast.error("Ce créneau vient d'être réservé. Choisissez-en un autre.");
        setTakenSlots((p) => [...p, slot]);
        setSlot(null);
      } else {
        toast.error("Erreur. Réessayez.");
      }
      return;
    }
    localStorage.setItem(THROTTLE_KEY, String(Date.now()));
    setDone(true);
  }

  if (done) {
    return (
      <SiteLayout>
        <section className="container mx-auto px-4 py-24 max-w-xl text-center">
          <div className="size-16 mx-auto rounded-full bg-secondary/15 grid place-items-center mb-6">
            <CheckCircle2 className="size-9 text-secondary" />
          </div>
          <h1 className="font-display text-4xl font-bold mb-4">Réservation confirmée</h1>
          <p className="text-muted-foreground mb-6">
            Merci {name.split(" ")[0]} ! Votre intervention est planifiée le{" "}
            <strong>{date && format(date, "EEEE d MMMM yyyy", { locale: fr })}</strong> de <strong>{slot}</strong>.
            Vous recevrez un email de confirmation sous quelques minutes.
          </p>
          <Button onClick={() => { setDone(false); setSlot(null); }} variant="outline">Nouvelle réservation</Button>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="bg-hero text-navy-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-widest text-gold mb-3">Réservation en ligne</div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-3 max-w-3xl">Choisissez votre créneau, en temps réel.</h1>
          <p className="text-navy-foreground/80 max-w-2xl">Disponibilités mises à jour à la seconde. Confirmation immédiate.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="p-6 border-border/60">
              <h2 className="font-display text-xl mb-4 flex items-center gap-2"><Clock className="size-5 text-secondary" /> Prestation</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Service</Label>
                  <Select value={serviceId} onValueChange={setServiceId}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{SERVICES.map((s) => <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Zone</Label>
                  <Select value={zoneId} onValueChange={setZoneId}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{ZONES.map((z) => <SelectItem key={z.id} value={z.id}>{z.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/60">
              <h2 className="font-display text-xl mb-4 flex items-center gap-2"><CalendarDays className="size-5 text-secondary" /> Date & créneau</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:border-r md:pr-6">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    locale={fr}
                    disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0)) || d.getDay() === 0}
                    className="pointer-events-auto"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium mb-3">
                    {date ? format(date, "EEEE d MMMM", { locale: fr }) : "Sélectionnez une date"}
                  </div>
                  {!date ? (
                    <div className="text-sm text-muted-foreground">Choisissez d'abord un jour.</div>
                  ) : loading ? (
                    <div className="text-sm text-muted-foreground">Chargement des créneaux…</div>
                  ) : (
                    <div className="space-y-2">
                      {availableSlots.map(({ slot: s, taken }) => (
                        <button
                          key={s}
                          type="button"
                          disabled={taken}
                          onClick={() => setSlot(s)}
                          className={`w-full text-left px-4 py-3 rounded-lg border transition text-sm ${
                            taken
                              ? "border-border bg-muted text-muted-foreground line-through cursor-not-allowed"
                              : slot === s
                                ? "border-gold bg-gold/10 text-primary font-semibold ring-2 ring-gold/40"
                                : "border-border hover:border-secondary hover:bg-secondary/5"
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span>{s}</span>
                            <span className="text-xs">{taken ? "Complet" : "Disponible"}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6 border-border/60 sticky top-24">
              <h2 className="font-display text-xl mb-4">Vos coordonnées</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="rn" className="mb-1.5 block">Nom complet *</Label>
                  <Input id="rn" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="re" className="mb-1.5 block">Email *</Label>
                    <Input id="re" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} />
                  </div>
                  <div>
                    <Label htmlFor="rp" className="mb-1.5 block">Téléphone *</Label>
                    <Input id="rp" value={phone} onChange={(e) => setPhone(e.target.value)} required maxLength={30} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="ra" className="mb-1.5 block">Adresse d'intervention *</Label>
                  <Input id="ra" value={address} onChange={(e) => setAddress(e.target.value)} required maxLength={255} placeholder="N° rue, ville" />
                </div>
                <div>
                  <Label htmlFor="rnotes" className="mb-1.5 block">Précisions (facultatif)</Label>
                  <Textarea id="rnotes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} rows={3} placeholder="Code d'accès, étage, points d'attention…" />
                </div>

                <div className="pt-4 border-t border-border text-sm space-y-1.5">
                  <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-medium">{SERVICES.find((s) => s.id === serviceId)?.label}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium">{date ? format(date, "d MMM yyyy", { locale: fr }) : "—"}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Créneau</span><span className="font-medium">{slot ?? "—"}</span></div>
                </div>

                <HumanCheck state={human} />

                <Button type="submit" disabled={submitting || !slot || !date} className="w-full bg-gold-gradient text-navy h-12 font-semibold">
                  {submitting ? "Confirmation…" : "Confirmer ma réservation"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">Aucun paiement en ligne — règlement après prestation.</p>
              </div>
            </Card>
          </div>
        </form>
      </section>
    </SiteLayout>
  );
}
