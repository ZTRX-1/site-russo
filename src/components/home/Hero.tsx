import { ShieldCheck, Star, Headset, MapPin, ParkingSquare, FileText } from "lucide-react";
import fachada from "/uploads/fachada-2.png";
import { CtaButton } from "@/components/ui/CtaButton";
import { WHATSAPP_URL, WHATSAPP_URL_ESPECIALISTA } from "@/lib/constants";
import { trackWhatsAppClick } from "@/lib/analytics";

export function Hero() {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden text-secondary-foreground"
      style={{ background: "var(--gradient-industrial-radial)" }}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-primary/15 blur-[80px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 red-glow-line" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-14 sm:px-6 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="animate-fade-up">
          <span className="glass-industrial inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Av. Escola Politécnica, 2850 • Rio Pequeno, SP
          </span>

          <h1 className="mt-5 font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
            Materiais elétricos e ferragens para quem{" "}
            <span className="text-primary">constrói</span> e{" "}
            <span className="text-primary">mantém</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Atendimento ágil no balcão e pelo WhatsApp para empresas, condomínios, eletricistas e residências na Zona Oeste de São Paulo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              onClick={() => trackWhatsAppClick("hero_orcamento", { href: WHATSAPP_URL })}
            >
              Solicitar orçamento
            </CtaButton>
            <CtaButton
              href={WHATSAPP_URL_ESPECIALISTA}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              icon={<Headset className="h-4 w-4 shrink-0" />}
              onClick={() =>
                trackWhatsAppClick("hero_especialista", { href: WHATSAPP_URL_ESPECIALISTA })
              }
            >
              Falar com especialista
            </CtaButton>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4 sm:gap-5">
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55">
                <Star className="h-3.5 w-3.5 shrink-0 fill-gold text-gold" /> Google
              </dt>
              <dd className="mt-1 font-display text-xl font-black text-white">5.0 ★</dd>
              <dd className="text-[11px] text-white/60">Avaliação dos clientes</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55">
                <FileText className="h-3.5 w-3.5 shrink-0 text-primary" /> B2B & NF-e
              </dt>
              <dd className="mt-1 font-display text-lg font-black leading-tight text-white">
                Nota Fiscal
              </dd>
              <dd className="text-[11px] text-white/60">Empresas e condomínios</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" /> Estoque
              </dt>
              <dd className="mt-1 font-display text-lg font-black leading-tight text-white">
                Pronta entrega
              </dd>
              <dd className="text-[11px] text-white/60">Retirada rápida no balcão</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55">
                <ParkingSquare className="h-3.5 w-3.5 shrink-0 text-primary" /> Loja Física
              </dt>
              <dd className="mt-1 font-display text-lg font-black leading-tight text-white">
                Estacionamento
              </dd>
              <dd className="text-[11px] text-white/60">Seg–Sex 8h–18h | Sáb 8h–13h</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-4 rounded-2xl bg-primary/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-secondary shadow-[var(--shadow-industrial)]">
            <div className="relative aspect-[4/3] w-full">
              <img
                src={fachada}
                alt="Fachada da Russo Elétrica e Ferragens no Rio Pequeno, Zona Oeste de São Paulo"
                width={800}
                height={600}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Rio Pequeno • Zona Oeste de SP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
