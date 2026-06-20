import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, RefreshCw } from "lucide-react";
import { makeChallenge, type Challenge } from "@/lib/anti-spam";

export type HumanCheckState = {
  honeypot: string;
  setHoneypot: (v: string) => void;
  startedAt: number;
  captcha: Challenge;
  regenerate: () => void;
  captchaInput: string;
  setCaptchaInput: (v: string) => void;
};

export function useHumanCheck(): HumanCheckState {
  const [honeypot, setHoneypot] = useState("");
  const [startedAt] = useState<number>(() => Date.now());
  const [captcha, setCaptcha] = useState<Challenge>(() => makeChallenge());
  const [captchaInput, setCaptchaInput] = useState("");
  const regenerate = () => { setCaptcha(makeChallenge()); setCaptchaInput(""); };
  return { honeypot, setHoneypot, startedAt, captcha, regenerate, captchaInput, setCaptchaInput };
}

export function HumanCheck({ state }: { state: HumanCheckState }) {
  // Re-render isn't needed for startedAt; just keep mounted.
  useEffect(() => {}, []);
  return (
    <div className="space-y-3">
      {/* Honeypot — hidden from real users, attractive to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" tabIndex={-1}>
        <label>
          Ne pas remplir
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={state.honeypot}
            onChange={(e) => state.setHoneypot(e.target.value)}
          />
        </label>
      </div>

      {/* Visible math captcha */}
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <Label htmlFor="hc-captcha" className="flex items-center gap-2 mb-2 text-sm font-medium">
          <ShieldCheck className="size-4 text-secondary" />
          Vérification anti-spam
        </Label>
        <div className="flex items-center gap-3">
          <div className="font-display text-lg font-semibold bg-background border border-border rounded-md px-3 py-2 select-none">
            {state.captcha.a} {state.captcha.op} {state.captcha.b} = ?
          </div>
          <Input
            id="hc-captcha"
            inputMode="numeric"
            pattern="[0-9]*"
            value={state.captchaInput}
            onChange={(e) => state.setCaptchaInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
            placeholder="Réponse"
            className="w-32"
            required
            aria-label="Réponse au calcul"
          />
          <button
            type="button"
            onClick={state.regenerate}
            className="size-9 grid place-items-center rounded-md border border-border hover:bg-background transition"
            aria-label="Nouveau calcul"
            title="Nouveau calcul"
          >
            <RefreshCw className="size-4" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Résolvez ce petit calcul pour confirmer que vous n'êtes pas un robot.</p>
      </div>
    </div>
  );
}
