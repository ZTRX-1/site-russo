import { useEffect, useState } from "react";
import { ArrowUp, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { trackWhatsAppClick } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const PERFIS = [
  "Empresa",
  "Condomínio",
  "Eletricista",
  "Prestador de serviço",
  "Residencial / Pessoa Física",
];

export function FloatingWhats() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [perfil, setPerfil] = useState("");
  const [nome, setNome] = useState("");
  const [lista, setLista] = useState("");

  useEffect(() => {
    if (isVisible) return;

    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0 && window.scrollY / total >= 0.2) {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || isDismissed || isOpen) return;
    const timer = window.setTimeout(() => setShowPopup(true), 800);
    return () => window.clearTimeout(timer);
  }, [isVisible, isDismissed, isOpen]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPopup(false);
    setIsDismissed(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const who = nome.trim();
    const text = lista.trim();
    const profileLabel = perfil || "Cliente";
    const isResidencial = !perfil || perfil === "Residencial / Pessoa Física";
    const intro = who
      ? isResidencial
        ? `Olá! Meu nome é ${who} e gostaria de um orçamento`
        : `Olá! Meu nome é ${who} (${profileLabel}) e gostaria de um orçamento`
      : isResidencial
        ? `Olá! Gostaria de solicitar um orçamento`
        : `Olá! Sou ${profileLabel.toLowerCase()} e gostaria de um orçamento`;
    const msg = text
      ? `${intro} para os seguintes materiais:\n\n${text}`
      : `${intro}. Podem me ajudar?`;

    const url = buildWhatsAppUrl(msg);
    trackWhatsAppClick("floating_russinho_orcamento", {
      href: url,
      perfil: profileLabel,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 right-3 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between bg-secondary px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="/uploads/mascote.webp"
                alt="Russinho"
                className="h-9 w-9 rounded-full bg-primary object-cover p-0.5"
              />
              <div>
                <p className="font-display text-sm font-bold leading-tight">
                  Orçamento Rápido • Russo
                </p>
                <p className="text-[11px] text-white/70">
                  Resposta rápida pelo WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar orçamento rápido"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 p-4">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Tipo de cliente
              </label>
              <select
                value={perfil}
                onChange={(e) => setPerfil(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="">Selecione seu perfil...</option>
                {PERFIS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Seu nome, empresa ou condomínio
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: João / Condomínio Parque Sul"
                className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Lista de materiais
              </label>
              <textarea
                rows={3}
                value={lista}
                onChange={(e) => setLista(e.target.value)}
                placeholder="Ex: 100m cabo 2,5mm, 4 disjuntores 20A, 10 lâmpadas LED..."
                className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-red-glow)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              Enviar mensagem no WhatsApp
            </button>
          </form>
        </div>
      )}

      {!isOpen && showPopup && !isDismissed && (
        <div className="relative mr-1 max-w-[210px] animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/5 hover:bg-gray-100"
            aria-label="Fechar popup"
          >
            <X className="h-3 w-3 text-secondary" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setShowPopup(false);
            }}
            className="relative block w-full rounded-2xl bg-white p-3 text-left text-[12px] font-semibold leading-snug text-secondary shadow-xl ring-1 ring-black/5 transition-transform after:absolute after:bottom-[-8px] after:right-6 after:h-4 after:w-4 after:rotate-45 after:bg-white after:content-[''] hover:scale-[1.02] active:scale-95"
          >
            <p>
              <span aria-hidden>👋</span> Posso ajudar?
              <br />
              <span className="font-normal text-secondary/80">
                Clique aqui para montar sua lista de orçamento.
              </span>
            </p>
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label={isOpen ? "Fechar orçamento rápido" : "Abrir orçamento rápido"}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setShowPopup(false);
        }}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-[0_12px_30px_-8px_oklch(0.55_0.22_27_/_0.55)] ring-2 ring-white transition-transform hover:scale-110 active:scale-95"
      >
        <img
          src="/uploads/mascote.webp"
          alt="Russinho - Orçamento Rápido"
          className="h-14 w-14 rounded-full object-cover"
        />
      </button>

      <button
        type="button"
        aria-label="Voltar ao topo"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/95 text-secondary shadow-md backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-secondary hover:text-white"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
