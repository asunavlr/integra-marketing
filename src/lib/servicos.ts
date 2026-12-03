/**
 * Conteúdo das páginas de serviço.
 *
 * DEMO: textos são de exemplo. Depoimentos e projetos de identidade são reais. Trocar pelo material real da
 * Íntegra (escopo, fotos de trabalhos, números e feedbacks de clientes).
 */
export type Servico = {
  slug: string;
  n: string;
  t: string;
  d: string;
  lede: string;
  capa: string;
  // Peça inteira (ex.: prancha de identidade): mostra sem cortar no detalhe.
  capaInteira?: string;
  numeros: [string, string][];
  inclui: [string, string][];
  etapas: [string, string][];
  galeria: string[];
  paraQuem: string;
  projetos?: { nome: string; desc: string; imgs: string[] }[];
  feedbacks: string[];
};

const LISTA: Servico[] = [
  {
    slug: "identidade-visual",
    n: "01",
    t: "Identidade visual",
    d: "Marca, logo e um sistema visual que acompanha a empresa crescer.",
    lede: "Uma marca que parece do tamanho do seu trabalho. Do logo ao último detalhe da papelaria, tudo falando a mesma língua.",
    capa: "/images/candy-placa.jpg",
    capaInteira: "/images/candy-completo.jpg",
    numeros: [["4 a 6", "semanas do briefing à entrega"], ["3", "rodadas de ajuste incluídas"], ["100%", "dos arquivos entregues editáveis"]],
    inclui: [
      ["Logo", "Versão principal, reduzida e símbolo, em cores e monocromática."],
      ["Paleta e tipografia", "Cores e fontes escolhidas para a marca ser reconhecida de longe."],
      ["Manual da marca", "Um guia simples de como usar, para qualquer fornecedor aplicar certo."],
      ["Aplicações", "Cartão, assinatura de e-mail, perfil e destaques do Instagram."],
    ],
    etapas: [
      ["Imersão", "Conversa sobre o negócio, o público e onde a marca quer chegar."],
      ["Direção", "Referências e caminhos visuais para escolher juntos."],
      ["Criação", "Desenho do logo e do sistema, com ajustes até ficar certo."],
      ["Entrega", "Arquivos finais, manual e as primeiras aplicações prontas."],
    ],
    galeria: ["/images/retrato-close.jpg", "/images/candy-sacola.jpg", "/images/cadeira.jpg"],
    paraQuem: "Empresas que cresceram mais rápido que a própria marca e hoje sentem que a imagem não acompanha a qualidade do serviço.",
    feedbacks: ["fb1"],
    projetos: [
      {
        nome: "Candy Doceria",
        desc: "Logo, paleta e aplicações para uma doceria: placa de fachada e sacola.",
        imgs: ["/images/candy-logo.jpg", "/images/candy-placa.jpg", "/images/candy-sacola.jpg", "/images/candy-cores.jpg"],
      },
      {
        nome: "Realize Group Brasil",
        desc: "Logo principal e secundária em dourado e grafite, paleta e aplicação em canecas.",
        imgs: ["/images/realize-logo.jpg", "/images/realize-secundaria.jpg", "/images/realize-caneca.jpg", "/images/realize-cores.jpg"],
      },
      {
        nome: "Percebeiras",
        desc: "Identidade para um café: logo, versões em fundo claro e colorido e placa de fachada.",
        imgs: ["/images/percebeiras-logo.jpg", "/images/percebeiras-versoes.jpg", "/images/percebeiras-placa.jpg"],
      },
    ],
  },
  {
    slug: "captacao-conteudo",
    n: "02",
    t: "Captação e conteúdo",
    d: "Gravação de vídeos, captação de conteúdo e edição, com constância e cuidado.",
    lede: "Constância sem perder a qualidade. Planejamento, gravação com celular, gimbal e drone, e edição pronta para postar.",
    capa: "/images/filmmaker.jpg",
    numeros: [["12+", "peças por mês no plano mensal"], ["1", "dia de captação por mês"], ["48h", "para os ajustes de edição"]],
    inclui: [
      ["Linha editorial", "Calendário do mês com temas, formatos e objetivos de cada post."],
      ["Gravação de vídeos", "Captação no seu espaço, com celular, gimbal e drone quando fizer sentido."],
      ["Edição", "Reels, carrosséis e stories editados no padrão visual da marca."],
      ["Legendas", "Textos e chamadas escritos para gerar conversa e contato."],
    ],
    etapas: [
      ["Planejamento", "Reunião mensal para alinhar pauta e datas importantes."],
      ["Gravação", "Um dia de captação com roteiro em mãos."],
      ["Edição", "Peças editadas e enviadas para aprovação."],
      ["Publicação", "Agendamento e acompanhamento do que performou melhor."],
    ],
    galeria: ["/images/retrato-close.jpg", "/images/celular-maos.jpg", "/images/celular.jpg"],
    paraQuem: "Negócios que sabem que precisam aparecer, mas não têm tempo nem equipe para produzir toda semana.",
    feedbacks: ["fb3", "fb4"],
  },
  {
    slug: "trafego-pago",
    n: "03",
    t: "Tráfego pago",
    d: "Campanhas guiadas por resultado, medidas de perto.",
    lede: "Anúncio com número, não com achismo. Campanhas no Instagram, Facebook e Google, acompanhadas toda semana.",
    capa: "/images/instagram.jpg",
    numeros: [["Semanal", "acompanhamento das campanhas"], ["Mensal", "relatório com o que funcionou"], ["0", "fidelidade obrigatória"]],
    inclui: [
      ["Estratégia", "Objetivo, público e verba definidos antes do primeiro anúncio."],
      ["Criativos", "Peças e textos pensados para cada etapa do funil."],
      ["Gestão", "Ajustes de público, lance e orçamento ao longo do mês."],
      ["Relatório", "Resultado explicado em linguagem simples, sem jargão."],
    ],
    etapas: [
      ["Diagnóstico", "Olhamos o que já foi feito e onde está o dinheiro perdido."],
      ["Montagem", "Configuração das contas, pixel e primeiras campanhas."],
      ["Otimização", "Testes e ajustes semanais com base nos números."],
      ["Escala", "Mais verba onde o retorno se provou."],
    ],
    galeria: ["/images/instagram-tela.jpg", "/images/celular-maos.jpg", "/images/retrato.jpg"],
    paraQuem: "Empresas que já investem em anúncio e não sabem se está dando retorno, ou que querem começar do jeito certo.",
    feedbacks: ["fb2"],
  },
  {
    slug: "consultoria",
    n: "04",
    t: "Consultoria",
    d: "Diagnóstico honesto e um plano com escopo e valor fechados.",
    lede: "Um olhar de fora sobre o seu marketing. Diagnóstico honesto e um plano claro do que fazer primeiro.",
    capa: "/images/cadeira.jpg",
    numeros: [["1", "encontro de diagnóstico"], ["30 dias", "de plano de ação"], ["Fechado", "escopo e valor desde o início"]],
    inclui: [
      ["Diagnóstico", "Análise da marca, das redes, do site e dos anúncios."],
      ["Plano de ação", "Prioridades dos próximos 30 dias, em ordem."],
      ["Encontro de retorno", "Conversa para tirar dúvidas e ajustar o caminho."],
      ["Indicação", "Quando faz sentido, quais serviços contratar e quais não."],
    ],
    etapas: [
      ["Conversa", "Entendemos o momento da empresa e o objetivo."],
      ["Análise", "Levantamento de tudo que já existe."],
      ["Plano", "Entrega do diagnóstico e das prioridades."],
      ["Retorno", "Acompanhamento para ver o plano andar."],
    ],
    galeria: ["/images/cadeira-close.jpg", "/images/retrato.jpg", "/images/filmmaker.jpg"],
    paraQuem: "Quem sente que faz muita coisa no marketing e não sabe o que realmente está funcionando.",
    feedbacks: ["fb2"],
  },
];

// Ordem pelo que a Íntegra mais faz; a numeração acompanha a ordem.
const ORDEM = ["captacao-conteudo", "trafego-pago", "consultoria", "identidade-visual"];
export const SERVICOS: Servico[] = ORDEM.map((slug, i) => ({
  ...LISTA.find((x) => x.slug === slug)!,
  n: String(i + 1).padStart(2, "0"),
}));

// Feedbacks reais (prints do WhatsApp), ligados aos serviços por id.
export const FEEDBACKS: Record<string, { q: string; c: string; print: string }> = {
  fb1: {
    q: "Confio muito no seu trabalho e tenho certeza de que vai ficar ainda mais lindo do que imagino. Seu talento é especial, está fazendo parte da realização de um sonho.",
    c: "Identidade visual",
    print: "/images/feedback-1.jpg",
  },
  fb2: {
    q: "Perfeito. Ficou muito bom! Já vou indicar, com certeza.",
    c: "Cliente da Íntegra",
    print: "/images/feedback-2.jpg",
  },
  fb3: {
    q: "Obrigada inclusive pela sua honestidade. Além do atendimento... encantada. Sou cliente, continuarei e indico.",
    c: "Social media",
    print: "/images/feedback-3.jpg",
  },
  fb4: {
    q: "Ficou show os novos posts! Pessoas elogiando os novos posts do Instagram.",
    c: "Social media",
    print: "/images/feedback-4.jpg",
  },
};
