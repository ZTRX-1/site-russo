import { useState } from "react";
import { Building2, Home, Wrench, HardHat, Hammer, ArrowRight, ClipboardList } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { trackWhatsAppClick } from "@/lib/analytics";
import {
  buildWhatsAppUrl,
  WHATSAPP_URL_EMPRESA,
  WHATSAPP_URL_CONDOMINIO,
  WHATSAPP_URL_CONSUMIDOR,
  WHATSAPP_URL_ELETRICISTA,
  WHATSAPP_URL_PRESTADOR,
} from "@/lib/constants";

const OPCOES = [
  {
    label: "Empresa",
    desc: "Compras recorrentes, nota fiscal e condição comercial combinada.",
    icon: Building2,
    href: WHATSAPP_URL_EMPRESA,
    highlight: true,
  },
  {
    label: "Condomínio",
    desc: "Materiais para manutenção predial e apoio a síndicos e zeladores.",
    icon: Building2,
    href: WHATSAPP_URL_CONDOMINIO,
    highlight: true,
  },
  {
    label: "Eletricista",
    desc: "Amplo estoque e condição especial para o profissional.",
    icon: Wrench,
    href: WHATSAPP_URL_ELETRICISTA,
  },
  {
    label: "Prestador de serviço",
    desc: "Ferramentas e materiais para você entregar o serviço no prazo.",
    icon: Hammer,
    href: WHATSAPP_URL_PRESTADOR,
  },
  {
    label: "Uso em casa",
    desc: "Reforma, reparo ou aquela dúvida antes de comprar. Pode chamar.",
    icon: Home,
    href: WHATSAPP_URL_CONSUMIDOR,
  },
];

export function QuickQuote() {
  const [perfil, setPerfil] = useState("");
  const [nome, setNome] = useState("");
  const [lista, setLista] = useState("");

  const handleSendList = (e: React.FormEvent) => {
    e.preventDefault();
    const text = lista.trim();
    const who = nome.trim();
    const profileLabel = perfil || "Cliente";
    const isResidencial = !perfil || perfil === "Uso em casa";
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
    trackWhatsAppClick("quick_quote_lista", { href: url, perfil: profileLabel });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="solicitar-orcamento"
      className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-secondary/95 py-14 text-secondary-foreground sm:py-20"
    >
      {/* linha vermelha iluminada, reforço da identidade industrial */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
            <HardHat className="h-3 w-3 shrink-0" /> Peça seu orçamento
          </span>
          <h2 className="mt-5 font-display text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            Como podemos ajudar?
          </h2>
          <p className="mt-4 text-base text-white/60 sm:text-lg">
            Escolha seu perfil e fale diretamente com nossa equipe pelo WhatsApp. A mensagem já é enviada com as informações necessárias para agilizar seu atendimento.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {OPCOES.map(({ label, desc, icon: Icon, href, highlight }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`quick_quote_${label.toLowerCase()}`, { href })}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 ${
                highlight
                  ? "border-primary/40 bg-gradient-to-br from-primary/[0.12] to-white/[0.02] hover:border-primary hover:shadow-[0_20px_60px_-15px] hover:shadow-primary/30"
                  : "border-white/10 bg-white/[0.03] hover:border-primary/40 hover:bg-white/[0.06]"
              }`}
            >
              {highlight && (
                <span className="absolute right-3 top-3 rounded-full bg-primary px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest text-primary-foreground">
                  B2B
                </span>
              )}
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl transition ${
                  highlight
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-white/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                }`}
              >
                <Icon className="h-6 w-6 shrink-0" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{label}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-snug text-white/60">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary">
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                Falar agora
                <ArrowRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        {/* Lista rápida de orçamento (CRO) */}
        <form
          onSubmit={handleSendList}
          className="mt-8 rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-sm sm:p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <ClipboardList className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  Já tem a lista de materiais pronta?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Preencha abaixo e clique em <strong className="text-white">Enviar lista</strong> — abrimos o WhatsApp com seu pedido organizado para nossa equipe cotar mais rápido.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12">
            <select
              value={perfil}
              onChange={(e) => setPerfil(e.target.value)}
              aria-label="Seu perfil"
              className="h-11 w-full rounded-lg border border-white/15 bg-secondary px-3 text-sm font-medium text-white focus:border-primary focus:outline-none md:col-span-3"
            >
              <option value="">Selecione seu perfil...</option>
              {OPCOES.map((o) => (
                <option key={o.label} value={o.label}>
                  {o.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome, empresa ou condomínio"
              className="h-11 w-full rounded-lg border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none md:col-span-3"
            />

            <input
              type="text"
              value={lista}
              onChange={(e) => setLista(e.target.value)}
              placeholder="Ex: 100m cabo 2,5mm, 4 disjuntores 20A..."
              className="h-11 w-full rounded-lg border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none md:col-span-4"
            />

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-red-glow)] transition-transform hover:-translate-y-0.5 md:col-span-2"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              Enviar lista
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-xs uppercase tracking-widest text-white/40">
          Atendimento humano, loja física no Rio Pequeno e fácil acesso para toda a Zona Oeste de São Paulo
        </p>
      </div>
    </section>
  );
}