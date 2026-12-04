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
  // Várias peças no topo da página, em mosaico, no lugar de uma foto só.
  capaMosaico?: string[];
  numeros: [string, string][];
  inclui: [string, string][];
  etapas: [string, string][];
  galeria: string[];
  paraQuem: string;
  // Slugs de MARCAS (projetos reais mostrados neste serviço).
  projetos?: string[];
  feedbacks: string[];
};

const LISTA: Servico[] = [
  {
    slug: "identidade-visual",
    n: "01",
    t: "Identidade visual",
    d: "Muito além de uma identidade visual, uma marca com propósito e personalidade.",
    lede: "Uma marca que parece do tamanho do seu trabalho. Do logo ao último detalhe da papelaria, tudo falando a mesma língua.",
    capa: "/images/candy-placa.jpg",
    capaMosaico: ["/images/realize-logo.jpg", "/images/candy-logo.jpg", "/images/w-percebeiras-placa.jpg"],
    numeros: [["1 semana", "do briefing à entrega"], ["3", "rodadas de ajuste incluídas"], ["100%", "dos arquivos entregues editáveis"]],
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
    galeria: ["/images/dona-cora-logo.jpg", "/images/samora-logo.jpg", "/images/w-pink-cherrie.jpg", "/images/andreia-caneca.jpg", "/images/alecrim-logo.jpg", "/images/aurora-logo.jpg", "/images/opcao-logo.jpg", "/images/w-rancho-logo.jpg"],
    paraQuem: "Empresas que cresceram mais rápido que a própria marca e hoje sentem que a imagem não acompanha a qualidade do serviço.",
    feedbacks: ["fb1"],
    projetos: ["candy", "realize", "percebeiras"],
  },
  {
    slug: "captacao-conteudo",
    n: "02",
    t: "Captação de conteúdo",
    d: "Planejamento, roteiro, gravação e edição, com constância e cuidado.",
    lede: "Constância sem perder a qualidade. Planejamento, gravação com celular, gimbal e drone, e edição pronta para postar.",
    capa: "/images/captacao-cirurgia.jpg",
    numeros: [["4 a 6", "peças por mês no plano mensal"], ["1", "dia de captação por mês"], ["48h", "para os ajustes de edição"]],
    inclui: [
      ["Planejamento", "Planejamento estratégico de conteúdo."],
      ["Artes", "Criação de artes e peças para redes sociais."],
      ["Publicação", "Publicação com frequência e direcionamento estratégico."],
      ["Roteiro e gravação", "Roteirização e gravação de conteúdos."],
      ["Tráfego pago", "Gestão de tráfego pago (Meta Ads)."],
    ],
    etapas: [
      ["Planejamento", "Reunião mensal para alinhar pauta e datas importantes."],
      ["Gravação", "Um dia de captação com roteiro em mãos."],
      ["Edição", "Peças editadas e enviadas para aprovação."],
      ["Publicação", "Agendamento e acompanhamento do que performou melhor."],
    ],
    galeria: ["/images/captacao-escritorio.jpg", "/images/arte-epg-criancas.jpg", "/images/arte-imovel.jpg", "/images/arte-karina.jpg"],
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
    numeros: [["Semanal", "acompanhamento das campanhas"], ["Mensal", "relatório com o que funcionou"], ["3 meses", "de contrato inicial"]],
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
    feedbacks: ["fb5", "fb6"],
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
  fb5: {
    q: "Fechei uma reserva de 15 pessoas pra agosto que veio do anúncio. Está chegando mensagem.",
    c: "Tráfego pago · Hotel São Tomé",
    print: "/images/feedback-5.jpg",
  },
  fb6: {
    q: "Deu pra fechar 3 reservas depois daquelas que falei pra Dani.",
    c: "Tráfego pago · Hotel São Tomé",
    print: "/images/feedback-6.jpg",
  },
  fb7: {
    q: "O trabalho de vocês é nota 10. Recomendo sem medo pra quem quer qualidade e eficiência.",
    c: "Cliente da Íntegra",
    print: "/images/feedback-7.jpg",
  },
  fb8: {
    q: "Todos da empresa são super atenciosos e prestativos. Já sou cliente há um ano e só tenho elogios!",
    c: "Avaliação no Google · Kárita Littiery",
    print: "/images/feedback-8.jpg",
  },
  fb9: {
    q: "A Íntegra é uma parceira séria, comprometida e muito competente no que faz. É responsável pelo marketing da Futtura.",
    c: "Avaliação no Google · Futtura",
    print: "/images/feedback-9.jpg",
  },
};

// Identidades criadas pela Íntegra. Cada uma abre uma página própria
// (#marca/<slug>) vestida com as cores da marca.
export type Marca = {
  slug: string;
  nome: string;
  segmento: string;
  desc: string;
  historia: string;
  // tinta2: texto sobre fundo2 (bloco de chamada).
  tema: { fundo: string; fundo2: string; tinta: string; tinta2: string; destaque: string };
  cores: { hex: string; nome: string }[];
  entregas: string[];
  pecas: { img: string; legenda: string }[];
};

export const MARCAS: Marca[] = [
  {
    slug: "candy",
    nome: "Candy Doceria",
    segmento: "Doceria",
    desc: "Logo, paleta e aplicações para uma doceria: placa de fachada e sacola.",
    historia: "Uma marca doce sem ser infantil: tipografia arredondada, o cupcake como símbolo e um rosa vivo equilibrado por tons de verde sálvia.",
    tema: { fundo: "#f8efe6", fundo2: "#a8c09f", tinta: "#3d2b33", tinta2: "#2f3a2c", destaque: "#e64f98" },
    cores: [
      { hex: "#A8C09F", nome: "Sálvia" },
      { hex: "#7F8E7C", nome: "Verde musgo" },
      { hex: "#E64F98", nome: "Rosa Candy" },
    ],
    entregas: ["Logo", "Paleta de cores", "Placa de fachada", "Sacola"],
    pecas: [
      { img: "/images/candy-logo.jpg", legenda: "O logo" },
      { img: "/images/candy-placa.jpg", legenda: "Placa de fachada" },
      { img: "/images/candy-sacola.jpg", legenda: "Sacola" },
      { img: "/images/candy-cores.jpg", legenda: "Paleta" },
    ],
  },
  {
    slug: "realize",
    nome: "Realize Group Brasil",
    segmento: "Negócios automotivos",
    desc: "Logo principal e secundária em dourado e grafite, paleta e aplicação em canecas.",
    historia: "Confiança em primeiro lugar: o aperto de mãos dentro do carro, dourado sobre grafite, com uma versão secundária para fundos claros.",
    tema: { fundo: "#232222", fundo2: "#393737", tinta: "#efefef", tinta2: "#efefef", destaque: "#bea268" },
    cores: [
      { hex: "#9B714E", nome: "Bronze" },
      { hex: "#BEA268", nome: "Dourado" },
      { hex: "#393737", nome: "Grafite" },
      { hex: "#EFEFEF", nome: "Gelo" },
    ],
    entregas: ["Logo principal", "Logo secundária", "Paleta de cores", "Canecas"],
    pecas: [
      { img: "/images/realize-logo.jpg", legenda: "Logo principal" },
      { img: "/images/realize-secundaria.jpg", legenda: "Logo secundária" },
      { img: "/images/realize-caneca-2.jpg", legenda: "Canecas" },
      { img: "/images/realize-cores.jpg", legenda: "Paleta" },
    ],
  },
  {
    slug: "percebeiras",
    nome: "Percebeiras",
    segmento: "Café",
    desc: "Identidade para um café: logo, versões em fundo claro e colorido e placa de fachada.",
    historia: "O nosso café: uma xícara desenhada em traço solto, tipografia clássica e tons de café, creme e vinho.",
    tema: { fundo: "#f5ead2", fundo2: "#6b4a20", tinta: "#3a2414", tinta2: "#f5ead2", destaque: "#9b322c" },
    cores: [
      { hex: "#F5EAD2", nome: "Creme" },
      { hex: "#6B4A20", nome: "Café" },
      { hex: "#9B322C", nome: "Vinho" },
    ],
    entregas: ["Logo", "Versões de cor", "Placa de fachada"],
    pecas: [
      { img: "/images/percebeiras-logo.jpg", legenda: "O logo" },
      { img: "/images/percebeiras-versoes.jpg", legenda: "Versões em fundo claro e colorido" },
      { img: "/images/percebeiras-placa.jpg", legenda: "Placa de fachada" },
    ],
  },
];
