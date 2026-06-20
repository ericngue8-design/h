export const SERVICES = [
  { id: "menage", label: "Ménage à domicile", basePerM2: 1.2, baseHour: 28, icon: "Sparkles", desc: "Entretien régulier ou ponctuel, produits éco-responsables fournis." },
  { id: "repassage", label: "Repassage", basePerM2: 0, baseHour: 26, icon: "Shirt", desc: "Repassage soigné à domicile, linge plié et rangé." },
  { id: "vitres", label: "Nettoyage de vitres", basePerM2: 0.9, baseHour: 32, icon: "Droplets", desc: "Vitres intérieures et extérieures, sans traces." },
  { id: "chantier", label: "Fin de chantier", basePerM2: 3.5, baseHour: 45, icon: "HardHat", desc: "Remise en état complète après travaux." },
  { id: "bureaux", label: "Entretien bureaux", basePerM2: 1.0, baseHour: 30, icon: "Building2", desc: "Locaux professionnels, en soirée ou matin tôt." },
  { id: "garde-enfants", label: "Garde d'enfants", basePerM2: 0, baseHour: 22, icon: "Baby", desc: "Garde à domicile, sortie d'école, baby-sitting." },
  { id: "seniors", label: "Aide aux seniors", basePerM2: 0, baseHour: 24, icon: "HeartHandshake", desc: "Accompagnement, courses, présence bienveillante." },
  { id: "jardinage", label: "Petit jardinage", basePerM2: 0.6, baseHour: 35, icon: "Trees", desc: "Tonte, taille, entretien d'extérieurs." },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];

export const FREQUENCIES = [
  { id: "ponctuel", label: "Ponctuel", multiplier: 1.0 },
  { id: "hebdo", label: "Hebdomadaire", multiplier: 0.88 },
  { id: "bimensuel", label: "Bimensuel", multiplier: 0.92 },
  { id: "mensuel", label: "Mensuel", multiplier: 0.95 },
] as const;

export const ZONES = [
  { id: "paris", label: "Paris intra-muros", multiplier: 1.15, postalPrefix: "75" },
  { id: "92", label: "Hauts-de-Seine (92)", multiplier: 1.08, postalPrefix: "92" },
  { id: "93", label: "Seine-Saint-Denis (93)", multiplier: 1.0, postalPrefix: "93" },
  { id: "94", label: "Val-de-Marne (94)", multiplier: 1.0, postalPrefix: "94" },
  { id: "78", label: "Yvelines (78)", multiplier: 1.05, postalPrefix: "78" },
  { id: "91", label: "Essonne (91)", multiplier: 1.0, postalPrefix: "91" },
  { id: "95", label: "Val-d'Oise (95)", multiplier: 1.0, postalPrefix: "95" },
  { id: "77", label: "Seine-et-Marne (77)", multiplier: 1.0, postalPrefix: "77" },
] as const;

export const TIME_SLOTS = [
  "08:00 - 10:00",
  "10:00 - 12:00",
  "13:00 - 15:00",
  "15:00 - 17:00",
  "17:00 - 19:00",
];

export function computeQuote(opts: {
  serviceId: string;
  surface: number;
  frequencyId: string;
  zoneId: string;
}) {
  const service = SERVICES.find((s) => s.id === opts.serviceId);
  const freq = FREQUENCIES.find((f) => f.id === opts.frequencyId);
  const zone = ZONES.find((z) => z.id === opts.zoneId);
  if (!service || !freq || !zone) return { base: 0, total: 0, afterTaxCredit: 0, hours: 0 };

  const surface = Math.max(0, opts.surface || 0);
  // Estimated hours: 1h / 30m² (min 1h) for surface-based services
  const hours = service.basePerM2 > 0 ? Math.max(1, Math.ceil(surface / 30)) : 2;
  const base = service.basePerM2 > 0 ? surface * service.basePerM2 + service.baseHour : service.baseHour * hours;
  const total = Math.round(base * freq.multiplier * zone.multiplier);
  const afterTaxCredit = Math.round(total * 0.5);
  return { base: Math.round(base), total, afterTaxCredit, hours };
}

export const BLOG_POSTS = [
  {
    slug: "5-astuces-menage-eco",
    title: "5 astuces pour un ménage éco-responsable",
    excerpt: "Adoptez des gestes simples pour un intérieur sain et respectueux de l'environnement.",
    date: "12 mai 2026",
    category: "Conseils",
  },
  {
    slug: "credit-impot-services-personne",
    title: "Crédit d'impôt 50% : comment ça marche ?",
    excerpt: "Tout savoir sur l'avantage fiscal lié aux services à la personne en France.",
    date: "28 avril 2026",
    category: "Fiscalité",
  },
  {
    slug: "preparer-fin-chantier",
    title: "Préparer un nettoyage de fin de chantier",
    excerpt: "Nos étapes clés pour livrer un chantier impeccable, prêt à habiter.",
    date: "10 avril 2026",
    category: "Pro",
  },
  {
    slug: "bien-choisir-aide-domicile",
    title: "Bien choisir son aide à domicile",
    excerpt: "Les critères qui font la différence entre un prestataire générique et un service haut de gamme.",
    date: "22 mars 2026",
    category: "Guide",
  },
];
