import { Zap, Lightbulb, Radio, Plug, Hammer, Wrench, Cable, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { SectionHeader } from "./SectionHeader";
import { buildWhatsAppUrl } from "@/lib/constants";

const CATEGORIAS = [
  {
    icon: Zap,
    name: "Infraestrutura elétrica",
    desc: "Fios, cabos, eletrodutos e quadros de distribuição.",
    image: "/uploads/cat-fios-tubos.png",
  },
  {
    icon: Lightbulb,
    name: "Iluminação LED",
    desc: "Lâmpadas, refletores e painéis para residência e comércio.",
    image: "/uploads/cat-leds.png",
  },
  {
    icon: Radio,
    name: "Luminárias e projetos",
    desc: "Luminárias técnicas, decorativas e industriais.",
    image: "/uploads/cat-luminarias.png",
  },
  {
    icon: Plug,
    name: "Acabamentos e chuveiros",
    desc: "Interruptores, tomadas, espelhos e duchas elétricas.",
    image: "/uploads/cat-acabamentos.png",
  },
  {
    icon: Hammer,
    name: "Ferramentas profissionais",
    desc: "Alicates, multímetros e itens para o dia a dia do profissional.",
    image: "/uploads/cat-ferramentas.png",
  },
  {
    icon: ShieldCheck,
    name: "Proteção elétrica",
    desc: "Disjuntores, DPS, DR e segurança para instalações.",
    image: "/uploads/cat-disjuntores.png",
  },
  {
    icon: Wrench,
    name: "EPIs e ferragens",
    desc: "Equipamentos de proteção, caixas e itens de fixação.",
    image: "/uploads/cat-epis.png",
  },
  {
    icon: Cable,
    name: "Atendimento no balcão",
    desc: "Retirada rápida, orientação técnica e estoque completo.",
    image: "/uploads/loja-balcao.png",
  },
];

export function Categorias() {
  return (
    <section id="categorias" className="bg-background py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Linhas de produto"
          title={<>Estoque real para projetos, obras e manutenção</>}
          description="Escolha uma categoria e fale diretamente com nossa equipe. Sua cotação começa antes mesmo de você chegar à loja."
          align="left"
        />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIAS.map(({ icon: Icon, name, desc, image }) => {
            const href = buildWhatsAppUrl(
              `Olá! Vim pelo site da Russo e gostaria de um orçamento na linha de ${name.toLowerCase()}.`
            );
            return (
              <WhatsAppLink
                key={name}
                href={href}
                source={`categoria_${name.toLowerCase().replace(/\s+/g, "_")}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-secondary">
                  <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.08] object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/90 text-primary backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-black tracking-tight text-foreground">
                    {name}
                  </h3>
                  <p className="mt-1.5 grow text-sm leading-snug text-muted-foreground">
                    {desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary transition-transform group-hover:translate-x-0.5">
                    Consultar estoque <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </div>
              </WhatsAppLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
