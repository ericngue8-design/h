// Anti-spam helpers — client-side validation rules + lightweight bot deterrents.
// Combined: honeypot field, math captcha, minimum form-fill time, stricter regex.
import { z } from "zod";

// Common stricter rules reused across forms
export const nameRule = z
  .string()
  .trim()
  .min(2, "Nom trop court")
  .max(80, "Nom trop long")
  .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/, "Caractères invalides dans le nom");

export const emailRule = z
  .string()
  .trim()
  .toLowerCase()
  .email("Email invalide")
  .max(160, "Email trop long")
  .refine((v) => !/(test|spam|abuse|noreply)@/.test(v), "Email non autorisé");

export const phoneRule = z
  .string()
  .trim()
  .min(8, "Téléphone trop court")
  .max(20, "Téléphone trop long")
  .regex(/^[0-9+\s().-]+$/, "Téléphone invalide");

export const phoneOptional = z
  .string()
  .trim()
  .max(20)
  .regex(/^[0-9+\s().-]*$/, "Téléphone invalide")
  .optional()
  .or(z.literal(""));

export const messageRule = z
  .string()
  .trim()
  .max(1000, "Message trop long")
  .refine((v) => !/(https?:\/\/|www\.)/i.test(v), "Les liens ne sont pas autorisés")
  .refine((v) => !/(viagra|casino|crypto|bitcoin|loan)/i.test(v), "Contenu détecté comme spam");

export const addressRule = z
  .string()
  .trim()
  .min(6, "Adresse trop courte")
  .max(200, "Adresse trop longue");

// Math captcha
export type Challenge = { a: number; b: number; op: "+" | "−"; answer: number };

export function makeChallenge(): Challenge {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  const op = Math.random() > 0.5 ? "+" : "−";
  const answer = op === "+" ? a + b : Math.max(a, b) - Math.min(a, b);
  return { a: Math.max(a, b), b: Math.min(a, b), op, answer };
}

// Anti-bot guard: honeypot must be empty + form filled in >= 3s + correct captcha
export type SpamGuard = {
  honeypot: string;
  startedAt: number;
  captchaInput: string;
  captcha: Challenge;
};

export function checkGuard(g: SpamGuard): { ok: true } | { ok: false; reason: string } {
  if (g.honeypot.trim() !== "") return { ok: false, reason: "Spam détecté." };
  if (Date.now() - g.startedAt < 3000) return { ok: false, reason: "Formulaire envoyé trop vite." };
  const n = Number(g.captchaInput);
  if (!Number.isFinite(n) || n !== g.captcha.answer) {
    return { ok: false, reason: "Réponse à la vérification incorrecte." };
  }
  return { ok: true };
}
