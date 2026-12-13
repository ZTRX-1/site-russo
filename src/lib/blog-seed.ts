export interface SeedPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  cover_url: string;
  author_name: string;
  published_at: string;
  content_html: string;
}

export const SEED_POSTS: SeedPost[] = [
  {
    id: "seed-1",
    slug: "como-escolher-bitola-de-fio-e-cabo-eletrico",
    title: "Como escolher a bitola correta de fio e cabo elétrico para sua obra",
    description:
      "Guia prático sobre bitolas de 1,5mm², 2,5mm², 4mm², 6mm² e 10mm² para iluminação, tomadas, chuveiros e ar-condicionado.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-fios-tubos.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-12-10T10:00:00Z",
    content_html: `
      <p>Escolher a bitola errada de um cabo elétrico é uma das principais causas de aquecimento, queda de tensão e desperdício de energia em residências e empresas.</p>
      <h2>Tabela rápida de referência</h2>
      <ul>
        <li><strong>1,5 mm²:</strong> Circuitos de iluminação (lâmpadas LED e luminárias).</li>
        <li><strong>2,5 mm²:</strong> Tomadas de uso geral (TUGs) em salas, quartos e escritórios.</li>
        <li><strong>4,0 mm²:</strong> Tomadas de uso específico (TUEs) como micro-ondas, lava-louças e ar-condicionado.</li>
        <li><strong>6,0 mm² ou 10,0 mm²:</strong> Chuveiros elétricos e torneiras elétricas de alta potência (conforme distância do quadro e tensão 127V/220V).</li>
      </ul>
      <h2>Por que exigir cabos certificados?</h2>
      <p>Na Russo Elétrica e Ferragens trabalhamos com marcas certificadas como <strong>SIL</strong> e <strong>Cobrecom</strong>, garantindo cobre puro e isolação antichama conforme a NBR 5410.</p>
    `,
  },
  {
    id: "seed-2",
    slug: "diferenca-entre-disjuntor-din-dr-e-dps",
    title: "Disjuntor DIN, DR e DPS: entenda a função de cada um no quadro elétrico",
    description:
      "Saiba por que o disjuntor comum não protege contra choques elétricos e como o DR e o DPS completam a segurança da instalação.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-disjuntores.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-12-08T10:00:00Z",
    content_html: `
      <p>Um quadro de distribuição moderno vai muito além dos disjuntores tradicionais. Cada dispositivo tem um papel específico na proteção de pessoas e equipamentos.</p>
      <ul>
        <li><strong>Disjuntor Termomagnético (DIN):</strong> Protege os fios e cabos contra sobrecarga e curto-circuito.</li>
        <li><strong>Interruptor Diferencial Residual (DR):</strong> Detecta fugas de corrente e desarma em milissegundos para evitar choques elétricos fatais.</li>
        <li><strong>Dispositivo de Proteção contra Surtos (DPS):</strong> Desvia picos de tensão causados por raios ou manobras na rede elétrica.</li>
      </ul>
      <p>Precisa montar ou atualizar seu quadro? Passe no balcão da Russo na Av. Escola Politécnica, 2850 com sua lista.</p>
    `,
  },
  {
    id: "seed-3",
    slug: "iluminacao-led-para-galpoes-e-comercios",
    title: "Iluminação LED para comércios e galpões: como economizar até 60% na conta de luz",
    description:
      "Veja como escolher refletores, lâmpadas tubulares e luminárias High Bay com o fluxo luminoso (lúmens) ideal para cada ambiente.",
    category: "Iluminação LED",
    cover_url: "/uploads/cat-leds.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-12-05T10:00:00Z",
    content_html: `
      <p>Na hora de iluminar lojas, escritórios ou galpões, olhar apenas para os Watts (W) é um erro comum. O indicador mais importante é a quantidade de <strong>Lúmens (lm)</strong> e a eficiência luminosa.</p>
      <h2>Temperatura de cor ideal</h2>
      <ul>
        <li><strong>3000K (Branco Quente):</strong> Áreas de descanso, recepções e vitrines aconchegantes.</li>
        <li><strong>4000K (Branco Neutro):</strong> Escritórios, salas de reunião e áreas de atendimento.</li>
        <li><strong>6500K (Branco Frio):</strong> Estoques, garagens, oficinas e galpões industriais.</li>
      </ul>
      <p>Trabalhamos com linhas completas <strong>Ourolux</strong> e <strong>Blumenau Iluminação</strong> à pronta entrega.</p>
    `,
  },
  {
    id: "seed-4",
    slug: "checklist-manutencao-eletrica-condominios",
    title: "Checklist de manutenção elétrica preventiva para condomínios",
    description:
      "Itens essenciais que síndicos e zeladores devem inspecionar mensalmente para evitar apagões, multas e gastos emergenciais.",
    category: "Condomínios & Empresas",
    cover_url: "/uploads/loja-expandida.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-12-02T10:00:00Z",
    content_html: `
      <p>Manter a parte elétrica do condomínio em dia reduz drasticamente chamados de emergência nos fins de semana.</p>
      <h2>O que verificar todo mês</h2>
      <ul>
        <li>Funcionamento das luzes de emergência e baterias nas escadarias.</li>
        <li>Sensores de presença e minuterias nos halls e garagens.</li>
        <li>Reaperto de conexões nos quadros de bombas e portões automáticos.</li>
        <li>Estoque mínimo de lâmpadas LED, disjuntores e fitas isolantes para reposição rápida.</li>
      </ul>
      <p>Na Russo atendemos condomínios da Zona Oeste com emissão de Nota Fiscal e reposição rápida.</p>
    `,
  },
  {
    id: "seed-5",
    slug: "ferramentas-indispensaveis-para-eletricista-profissional",
    title: "7 ferramentas indispensáveis na mala do eletricista profissional",
    description:
      "Do alicate amperímetro ao decapador automático: confira os equipamentos que aumentam sua produtividade e segurança em campo.",
    category: "Ferramentas & EPIs",
    cover_url: "/uploads/cat-ferramentas.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-28T10:00:00Z",
    content_html: `
      <p>Ter ferramentas isoladas (1000V) e instrumentos de medição confiáveis faz toda a diferença na entrega de um serviço limpo e seguro.</p>
      <ol>
        <li>Alicate amperímetro digital True RMS.</li>
        <li>Alicate universal e alicate de corte diagonal isolados 1000V.</li>
        <li>Jogo de chaves de fenda e Phillips isoladas.</li>
        <li>Decapador de fios automático.</li>
        <li>Detector de tensão sem contato (caneta teste).</li>
        <li>Passa-fio com alma de aço para eletrodutos.</li>
        <li>Trena e nível de mão para alinhamento de caixas e luminárias.</li>
      </ol>
    `,
  },
  {
    id: "seed-6",
    slug: "epis-obrigatorios-para-servicos-eletricos-nr10",
    title: "EPIs essenciais para trabalhos com eletricidade segundo a NR-10",
    description:
      "Conheça os equipamentos de proteção individual que não podem faltar para eletricistas, técnicos de manutenção e equipes prediais.",
    category: "Ferramentas & EPIs",
    cover_url: "/uploads/cat-epis.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-24T10:00:00Z",
    content_html: `
      <p>A segurança em instalações elétricas começa antes mesmo de abrir o quadro de força. O uso correto de EPIs certificados protege contra choques, arcos elétricos e quedas.</p>
      <ul>
        <li>Capacete classe B (isolamento elétrico).</li>
        <li>Luvas isolantes de borracha com luva de cobertura em vaqueta.</li>
        <li>Óculos de proteção contra impactos e radiação.</li>
        <li>Calçado de segurança sem partes metálicas (biqueira de composite).</li>
      </ul>
    `,
  },
  {
    id: "seed-7",
    slug: "como-escolher-interruptores-e-tomadas-pial-alumbra",
    title: "Interruptores e tomadas: como escolher a linha certa para cada ambiente",
    description:
      "Diferenças entre tomadas de 10A e 20A, módulos USB e acabamentos das linhas PIAL Legrand e Alumbra.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-acabamentos.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-20T10:00:00Z",
    content_html: `
      <p>Além da estética das placas e espelhos, a escolha correta da amperagem evita derretimentos e mau contato.</p>
      <ul>
        <li><strong>Tomadas de 10A (pino fino 4,0mm):</strong> TVs, carregadores, computadores e abajures.</li>
        <li><strong>Tomadas de 20A (pino grosso 4,8mm):</strong> Air fryer, micro-ondas, secador de cabelo e ferro de passar.</li>
      </ul>
      <p>Na Russo você encontra módulos, suportes e placas completas <strong>PIAL Legrand</strong> e <strong>Alumbra</strong>.</p>
    `,
  },
  {
    id: "seed-8",
    slug: "instalacao-chuveiro-eletrico-segura",
    title: "Troca de chuveiro elétrico: 5 cuidados para evitar curto e cheiro de queimado",
    description:
      "Por que nunca usar fita isolante comum ou plugue de tomada no chuveiro e qual conector utilizar.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-acabamentos.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-15T10:00:00Z",
    content_html: `
      <p>Chuveiros de 5500W a 7500W puxam uma corrente altíssima. Emendas mal feitas geram aquecimento imediato.</p>
      <ul>
        <li><strong>Nunca use tomada comum:</strong> Utilize conector de porcelana ou conector de mola (Wago) dimensionado para a corrente.</li>
        <li>Confira se o disjuntor e a bitola do fio (6mm² ou 10mm²) são compatíveis com a potência do chuveiro.</li>
        <li>Sempre ligue o fio terra (verde/amarelo) corretamente.</li>
      </ul>
    `,
  },
  {
    id: "seed-9",
    slug: "como-comprar-material-eletrico-com-nota-fiscal-empresas",
    title: "Compras corporativas: como agilizar cotações com Nota Fiscal na Zona Oeste",
    description:
      "Saiba como empresas, construtoras e prestadores de serviço economizam tempo comprando com estoque local no Rio Pequeno.",
    category: "Condomínios & Empresas",
    cover_url: "/uploads/loja-balcao.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-10T10:00:00Z",
    content_html: `
      <p>Parar uma obra ou manutenção por falta de um disjuntor ou rolo de cabo custa caro. Ter um fornecedor próximo com estoque real e emissão ágil de NF-e resolve esse gargalo.</p>
      <p>Envie sua lista de materiais pelo WhatsApp antes de sair da empresa: nossa equipe separa os itens e deixa tudo pronto para retirada rápida no balcão com estacionamento próprio.</p>
    `,
  },
  {
    id: "seed-10",
    slug: "luminarias-decorativas-e-tecnicas-para-escritorios",
    title: "Luminárias técnicas e decorativas: como valorizar fachadas e escritórios",
    description:
      "Dicas para combinar painéis de embutir, trilhos eletrificados e arandelas externas com proteção IP65.",
    category: "Iluminação LED",
    cover_url: "/uploads/cat-luminarias.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-11-05T10:00:00Z",
    content_html: `
      <p>Um bom projeto luminotécnico melhora o conforto visual no trabalho e valoriza a arquitetura do imóvel.</p>
      <p>Para áreas externas e fachadas, dê preferência a luminárias e refletores com grau de proteção <strong>IP65 ou superior</strong>, resistentes à chuva e poeira.</p>
    `,
  },
  {
    id: "seed-11",
    slug: "sensores-de-presenca-economia-energia-areas-comuns",
    title: "Sensores de presença: quanto um condomínio economiza nas áreas comuns?",
    description:
      "Entenda os tipos de sensor (sobrepor, embutir, teto 360°) e como configurar o tempo de acionamento ideal.",
    category: "Condomínios & Empresas",
    cover_url: "/uploads/cat-leds.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-10-30T10:00:00Z",
    content_html: `
      <p>Deixar luzes acesas 24 horas em corredores, escadas e garagens pesa no boleto do condomínio. Com sensores de presença bem regulados, a iluminação só é acionada quando há movimento.</p>
      <p>Consulte nossa equipe para escolher o modelo compatível com lâmpadas LED (evitando que fiquem piscando).</p>
    `,
  },
  {
    id: "seed-12",
    slug: "cabos-de-rede-cat5e-ou-cat6-qual-escolher",
    title: "Cabo de rede Cat5e ou Cat6: qual usar em residências e escritórios?",
    description:
      "Veja as diferenças de velocidade, blindagem e custo-benefício para infraestrutura de internet e câmeras.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-fios-tubos.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-10-25T10:00:00Z",
    content_html: `
      <p>Com planos de internet cada vez mais rápidos, passar o cabo certo na tubulação evita ter que quebrar parede no futuro.</p>
      <ul>
        <li><strong>Cat5e:</strong> Atende bem até 1 Gbps em distâncias curtas.</li>
        <li><strong>Cat6:</strong> Melhor isolação contra interferências e suporte a até 10 Gbps em trechos curtos — ideal para escritórios e automação.</li>
      </ul>
    `,
  },
  {
    id: "seed-13",
    slug: "como-organizar-e-identificar-quadro-de-distribuicao",
    title: "Como organizar e identificar o quadro de distribuição da sua casa ou empresa",
    description:
      "Boas práticas de montagem com barramentos de neutro, terra, pente de fase e identificação de circuitos.",
    category: "Materiais Elétricos",
    cover_url: "/uploads/cat-disjuntores.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-10-20T10:00:00Z",
    content_html: `
      <p>Um quadro organizado com barramentos adequados e etiquetas claras facilita qualquer manutenção futura e evita desligar o circuito errado.</p>
      <p>Utilize sempre barramento pente para interligar os disjuntores DIN com segurança e acabamento profissional.</p>
    `,
  },
  {
    id: "seed-14",
    slug: "buchas-e-parafusos-qual-usar-em-alvenaria-e-drywall",
    title: "Buchas e parafusos: como escolher a fixação certa para alvenaria, bloco oco e drywall",
    description:
      "Guia rápido de ferragens para fixar quadros, luminárias, suportes e prateleiras sem risco de soltar.",
    category: "Ferramentas & EPIs",
    cover_url: "/uploads/loja-expandida.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-10-15T10:00:00Z",
    content_html: `
      <p>Cada tipo de parede exige uma bucha específica:</p>
      <ul>
        <li><strong>Alvenaria maciça:</strong> Bucha de nylon S6, S8 ou S10 tradicional.</li>
        <li><strong>Bloco oco / tijolo baiano:</strong> Bucha com abas que travam por dentro do furo.</li>
        <li><strong>Drywall (gesso acartonado):</strong> Bucha borboleta ou bucha específica para drywall.</li>
      </ul>
    `,
  },
  {
    id: "seed-15",
    slug: "atendimento-tecnico-no-balcao-rio-pequeno-av-escola-politecnica",
    title: "Por que comprar materiais elétricos em loja física com atendimento técnico no Rio Pequeno?",
    description:
      "Economize tempo, evite compras erradas e retire seus materiais na Av. Escola Politécnica, 2850 com estacionamento próprio.",
    category: "Condomínios & Empresas",
    cover_url: "/uploads/equipe-russo.png",
    author_name: "Equipe Técnica Russo",
    published_at: "2026-10-10T10:00:00Z",
    content_html: `
      <p>Comprar material elétrico pela internet sem saber a especificação exata muitas vezes resulta em atraso na obra e troca demorada.</p>
      <p>Na <strong>Russo Elétrica e Ferragens</strong>, você conta com atendimento humano no balcão, orientação técnica real, emissão de Nota Fiscal e estacionamento próprio na Av. Escola Politécnica, 2850.</p>
    `,
  },
];
