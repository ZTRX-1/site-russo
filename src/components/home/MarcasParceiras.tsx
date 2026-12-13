import { Award, ShieldCheck } from "lucide-react";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/constants";

function LogoTramontina() {
  return (
    <svg viewBox="0 0 240 64" className="h-16 w-full" aria-label="Tramontina">
      <rect x="4" y="8" width="232" height="48" rx="10" fill="#004C97" />
      <text
        x="120"
        y="40"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="1.8"
      >
        TRAMONTINA
      </text>
    </svg>
  );
}

function LogoIntelbras() {
  return (
    <svg viewBox="0 0 240 64" className="h-16 w-full" aria-label="Intelbras">
      <text
        x="120"
        y="43"
        textAnchor="middle"
        fill="#00A335"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="900"
        fontSize="38"
        letterSpacing="-1"
      >
        intelbras
      </text>
    </svg>
  );
}

const MARCAS = [
  { name: "PIAL Legrand", logo: "/uploads/marcas/pial.png", category: "Interruptores e tomadas" },
  { name: "COBRECOM", logo: "/uploads/marcas/cobrecom.png", category: "Fios e cabos elétricos" },
  { name: "ALUMBRA", logo: "/uploads/marcas/alumbra.webp", category: "Disjuntores e quadros" },
  { name: "OUROLUX", logo: "/uploads/marcas/ourolux.png", category: "Iluminação LED" },
  { name: "BLUMENAU", logo: "/uploads/marcas/blumenau.png", category: "Luminárias e projetos" },
  { name: "Tramontina", logo: "/uploads/marcas/tramontina-new.jpg", category: "Ferramentas e materiais" },
  { name: "Legrand", logo: "/uploads/marcas/legrand.png", category: "Infraestrutura elétrica" },
  { name: "Steck", logo: "/uploads/marcas/steck.png", category: "Proteção e conexões" },
  { name: "Lorenzetti", logo: "/uploads/marcas/lorenzetti.jpg", category: "Chuveiros e aquecedores" },
  { name: "Intelbras", logo: "/uploads/marcas/intelbras-new.png", category: "Segurança e redes" },
];

export function MarcasParceiras() {
  const sillHref = buildWhatsAppUrl(
    "Olá! Vi no site que a Russo é vendedor autorizado SILL e gostaria de cotar produtos da marca."
  );

  const marqueeItems = [...MARCAS, ...MARCAS];

  return (
    <section id="marcas" className="overflow-hidden border-y border-border/60 bg-muted/40 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            <ShieldCheck className="h-3.5 w-3.5" /> Marcas que trabalhamos
          </span>
          <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            Qualidade garantida pelas principais marcas do setor
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Trabalhamos com linhas originais, certificação e procedência para obras residenciais, comerciais e industriais.
          </p>
        </div>

        {/* Destaque Vendedor Autorizado SILL */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-primary/30 bg-secondary p-6 text-secondary-foreground shadow-[var(--shadow-industrial)] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-20 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2.5 shadow-sm">
                <img
                  src="/uploads/marcas/sill.jpg"
                  alt="SILL"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                  <Award className="h-3.5 w-3.5" /> Vendedor Autorizado SILL
                </span>
                <h3 className="mt-2 font-display text-xl font-black text-white sm:text-2xl">
                  Linha completa SILL com procedência e suporte técnico
                </h3>
                <p className="mt-1 max-w-xl text-sm text-white/70">
                  Consulte disponibilidade imediata no balcão ou solicite cotação para empresas, condomínios e obras.
                </p>
              </div>
            </div>

            <WhatsAppLink
              href={sillHref}
              source="marcas_sill_autorizado"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-red-glow)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              Cotar linha SILL
            </WhatsAppLink>
          </div>
        </div>
      </div>

      {/* Carrossel animado contínuo com logos oficiais */}
      <div className="relative mt-8 w-full overflow-hidden py-2">
        <div className="animate-marquee flex gap-4 px-4">
          {marqueeItems.map(({ name, logo, category }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex w-56 shrink-0 flex-col items-center justify-between rounded-xl border border-border bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-card)] sm:w-64"
            >
              <div className="flex h-20 w-full items-center justify-center p-2">
                <img
                  src={logo}
                  alt={name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full rounded-md object-contain"
                />
              </div>
              <p className="mt-3 text-xs font-semibold leading-snug text-muted-foreground">
                {category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
