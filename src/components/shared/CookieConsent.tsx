import { useState, useEffect } from "react";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import { setConsent } from "@/lib/analytics";

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (consent === "accepted") {
      setConsent(true);
    } else if (consent === "essential") {
      setConsent(false);
    } else if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setConsent(true);
    setIsVisible(false);
  };

  const handleSavePrefs = () => {
    if (analyticsEnabled) {
      localStorage.setItem("cookie-consent", "accepted");
      setConsent(true);
    } else {
      localStorage.setItem("cookie-consent", "essential");
      setConsent(false);
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-[9999] w-[94%] -translate-x-1/2 sm:right-6 sm:bottom-6 sm:left-auto sm:w-full sm:max-w-md sm:translate-x-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-secondary p-5 text-secondary-foreground shadow-[var(--shadow-industrial)]">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-black tracking-tight text-white">
              Privacidade e Cookies
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Usamos cookies essenciais para o funcionamento do site e cookies opcionais para melhorar sua experiência na Russo.
            </p>
          </div>
        </div>

        {showPrefs && (
          <div className="mt-4 space-y-2.5 rounded-xl border border-white/10 bg-black/25 p-3.5 text-xs">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-white">Cookies Essenciais</p>
                <p className="text-[11px] text-white/60">Necessários para navegação e segurança.</p>
              </div>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-white/80">
                Sempre ativo
              </span>
            </div>
            <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-white/10 pt-2.5">
              <div>
                <p className="font-bold text-white">Cookies Opcionais</p>
                <p className="text-[11px] text-white/60">Análise de acesso e melhoria de atendimento.</p>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
          >
            Aceitar todos
          </button>
          {showPrefs ? (
            <button
              type="button"
              onClick={handleSavePrefs}
              className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
            >
              Salvar preferências
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowPrefs(true)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:bg-white/5"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Preferências
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
