import { caminho } from "../lib/caminho";
// =====================================================================
// CONTEÚDO DO SITE: PEPEU BARBER (protótipo, dez/2026).
// Todo texto da página sai daqui. Os componentes não têm texto próprio.
//
// Fontes dos dados (consultadas em 2026-12-02):
// - Booksy: serviços, preços, durações, equipe, endereço, nota 5,0 (195 avaliações), fotos.
// - Instagram @pepeubarber: bio ("Sua imagem com AUTENTICIDADE e ESTILO", fundador @pepeuvhr).
// - Google Maps: coordenadas do ponto.
// Campos com PENDENTE dependem da barbearia ou da revisão jurídica no Projeto.
// =====================================================================
import type { ImageMetadata } from "astro";
import { VIEWBOX, LETREIRO, BIGODE } from "./marca-paths";

import fotoPepeu from "../assets/pepeu/pepeu.jpg";
import fotoCoco from "../assets/pepeu/coco.jpg";
import fotoSocial from "../assets/pepeu/corte-social.jpg";
import fotoMullet from "../assets/pepeu/corte-mullet.jpg";
import fotoDegrade from "../assets/pepeu/corte-degrade.jpg";
import fotoFachada from "../assets/pepeu/fachada.jpg";
import fotoSalao from "../assets/pepeu/salao.jpg";
import fotoTesoura from "../assets/pepeu/tesoura-pente.jpg";

// ---------- Tipos ----------

export interface Prestador {
  nome: string;
  profissao: string;
  cidade: string;
  regiao: string;
  whatsapp: string; // só dígitos com DDI e DDD. Vazio = PENDENTE (não achamos número público)
  instagram?: string;
  endereco?: string;
  razaoSocial: string; // PENDENTE se vazio
  cnpj: string; // PENDENTE se vazio
  urlSite: string;
}

export interface Seo {
  titulo: string;
  descricao: string;
  noindex: boolean; // true até passar pelos portões de publicação
  tipoSchema: string;
}

export interface PecaLogo {
  d: string;
  cor: string;
  corEscuro?: string;
  acabamento?: "fosco" | "brilhante";
}
export interface Marca {
  logo: {
    viewBox: string;
    pecas: PecaLogo[];
    tresD: boolean; // neste projeto: false (logo 2D na hero, pedido do Fernando)
    profundidade?: number;
    mostrarNome: boolean;
  };
}

export interface Movimento {
  respeitarReducao: boolean; // portão de acessibilidade: deixe true
}

export interface ImagemConteudo {
  src: ImageMetadata;
  alt: string;
}

export interface Agendamento {
  url: string; // página de agendamento (Booksy)
  rotulo: string; // texto padrão dos botões
}

export interface Hero {
  selo: string;
  titulo: string;
  subtitulo: string;
  cta: string;
  cta2: { texto: string; href: string };
  whatsapp: { texto: string; mensagem: string }; // 2º botão da hero
  notaCta: string;
}

export interface Secao<T> {
  id: string;
  menu?: string;
  sobretitulo?: string; // linha pequena em caixa alta acima do título
  titulo: string;
  intro?: string;
  itens: T[];
}

// Ferramenta animada que ilustra cada serviço (componentes em src/componentes/ferramentas)
export type Ferramenta = "tesoura" | "navalha" | "maquina" | "pincel" | "pente" | "borrifador" | "toalha";

export interface Servico {
  titulo: string;
  texto: string;
  preco: string; // como no Booksy
  duracao: string;
  ferramenta: Ferramenta;
  destaque?: boolean; // o mais pedido ganha o bloco escuro
}

export interface ItemTrilha { titulo: string; texto: string }

export interface Barbeiro {
  apelido: string;
  nome: string;
  papel: string;
  texto: string;
  foto: ImagemConteudo;
}

export interface FotoGaleria extends ImagemConteudo { legenda: string; formato: "alta" | "larga" }

export type Plataforma = "Booksy" | "Google" | "Instagram";
export interface NotaPlataforma { plataforma: Plataforma; nota?: string; total: number; rotulo: string; link: string }
// Comentário REAL, copiado sem edição (só corte com reticências). Nome abreviado por privacidade.
export interface Depoimento { texto: string; nome: string; plataforma: Plataforma; quando: string; estrelas?: number; servico?: string }
export interface Avaliacoes {
  id: string;
  menu?: string;
  sobretitulo: string;
  titulo: string;
  intro: string;
  notas: NotaPlataforma[];
  depoimentos: Depoimento[];
}

export interface PerguntaFaq { pergunta: string; resposta: string }

export interface CtaFinal {
  titulo: string;
  texto: string;
  botao: string;
  notaReceio: string;
}

export interface Contato {
  id: string;
  menu?: string;
  titulo: string;
  intro?: string;
  endereco: string;
  complemento: string;
  horarios: { dia: string; hora: string }[];
  notaHorario: string;
  mapa: { url: string; texto: string };
  instagram: { url: string; texto: string };
}

export interface ConteudoSite {
  prestador: Prestador;
  seo: Seo;
  marca: Marca;
  movimento: Movimento;
  agendamento: Agendamento;
  cabecalho: { botao: string };
  hero: Hero;
  servicos: Secao<Servico>;
  trilha: Secao<ItemTrilha>;
  equipe: Secao<Barbeiro>;
  galeria: Secao<FotoGaleria>;
  avaliacoes: Avaliacoes;
  faq: Secao<PerguntaFaq>;
  ctaFinal: CtaFinal;
  contato: Contato;
  ctaFixo: string;
  rodape: { textoPrivacidade: string; rotuloContato: string; rotuloCnpj: string; lema: string };
}

// ---------- Conteúdo ----------

const BOOKSY = "https://booksy.com/pt-br/276079_pepeu-barber_barbearias_804125_porto-alegre";

export const SITE: ConteudoSite = {
  prestador: {
    nome: "Pepeu Barber",
    profissao: "Barbearia",
    cidade: "Porto Alegre",
    regiao: "Porto Alegre, RS",
    whatsapp: "5551981507816", // informado pelo Fernando em 2026-12-02 (wa.me/5551981507816)
    instagram: "https://www.instagram.com/pepeubarber/",
    endereco: "Rua Umbu, 715, loja 02, Porto Alegre (RS), CEP 91350-100",
    razaoSocial: "", // PENDENTE: revisão jurídica no Projeto
    cnpj: "", // PENDENTE: revisão jurídica no Projeto
    urlSite: "https://fernandodipp.github.io", // PENDENTE: domínio próprio (até lá, GitHub Pages; a subpasta vem de BASE_PATH)
  },

  seo: {
    titulo: "Pepeu Barber | Barbearia na Rua Umbu, Porto Alegre",
    descricao:
      "Barbearia na Rua Umbu, 715, em Porto Alegre, desde 2020. Corte de cabelo e barba com hora marcada no Booksy. Nota 5,0 no Booksy e 4,9 no Google.",
    noindex: true, // protótipo: só vira false depois dos portões
    tipoSchema: "BarberShop",
  },

  marca: {
    logo: {
      viewBox: VIEWBOX,
      pecas: [
        { d: LETREIRO, cor: "--color-marca", corEscuro: "--color-surface" },
        { d: BIGODE, cor: "--color-couro", corEscuro: "--color-cobre" },
      ],
      tresD: false,
      mostrarNome: false, // o logo já traz o nome
    },
  },

  movimento: { respeitarReducao: true },

  agendamento: { url: BOOKSY, rotulo: "Agendar no Booksy" },

  cabecalho: { botao: "Agendar" },

  hero: {
    selo: "Desde 2020 · Barba, cabelo & bigode",
    titulo: "Barbearia de bairro em Porto Alegre.",
    subtitulo:
      "Sua imagem com autenticidade e estilo, na Rua Umbu, 715. Cabelo e barba com hora marcada, num clima leve de resenha.",
    cta: "Agendar no Booksy",
    cta2: { texto: "Ver serviços e preços", href: "#servicos" },
    whatsapp: { texto: "Chamar no WhatsApp", mensagem: "Olá! Vim pelo site da Pepeu Barber." },
    notaCta: "5,0 no Booksy (195 avaliações) · 4,9 no Google (56)",
  },

  servicos: {
    id: "servicos",
    menu: "Serviços",
    sobretitulo: "Tabela da casa",
    titulo: "Serviços e preços",
    intro: "Os mesmos preços e tempos do Booksy. Na hora de agendar, você escolhe o serviço, o barbeiro e o horário.",
    itens: [
      { titulo: "Combo cabelo + barba", texto: "Corte e barba no mesmo horário, um combinando com o outro.", preco: "R$ 80", duracao: "1h10", ferramenta: "navalha", destaque: true },
      { titulo: "Cabelo", texto: "Corte na tesoura e na máquina: social, degradê, mullet.", preco: "R$ 45", duracao: "35 min", ferramenta: "tesoura" },
      { titulo: "Barba", texto: "Desenho, aparo e acabamento na navalha.", preco: "R$ 45", duracao: "30 min", ferramenta: "pincel" },
      { titulo: "Combo + barboterapia", texto: "Cabelo e barba com toalha quente e cuidado extra na pele.", preco: "R$ 100", duracao: "1h", ferramenta: "toalha" },
      { titulo: "Máquina", texto: "Passada de máquina rápida, para manter o corte em dia.", preco: "R$ 30", duracao: "15 min", ferramenta: "maquina" },
      { titulo: "Hidratação", texto: "Cuidado para deixar o cabelo ou a barba mais macios.", preco: "R$ 30", duracao: "+30 min", ferramenta: "borrifador" },
      { titulo: "Sobrancelha", texto: "Limpeza e alinhamento discreto.", preco: "R$ 20", duracao: "5 min", ferramenta: "pente" },
    ],
  },

  trilha: {
    id: "como-funciona",
    sobretitulo: "Da agenda à cadeira",
    titulo: "Como funciona o seu horário",
    intro: "Com hora marcada, você não depende de fila. O horário é seu.",
    itens: [
      { titulo: "Escolha no Booksy", texto: "Serviço, barbeiro, dia e hora, direto pelo celular." },
      { titulo: "Chegue na Rua Umbu", texto: "Número 715, loja 02. Procure o letreiro creme com moldura verde." },
      { titulo: "Converse na cadeira", texto: "Conte o que quer. O barbeiro sugere o que combina com você." },
      { titulo: "Saia alinhado", texto: "Corte e barba nos detalhes. O próximo horário fica a um toque, no Booksy." },
    ],
  },

  equipe: {
    id: "equipe",
    menu: "Equipe",
    sobretitulo: "Quem está na cadeira",
    titulo: "Os barbeiros da casa",
    intro: "Dois barbeiros, uma casa pequena e atendimento de quem conhece o cliente pelo nome.",
    itens: [
      {
        apelido: "Pepeu",
        nome: "", // só apelido até a autorização por escrito (decisão do Fernando, 2026-12-02)
        papel: "Fundador",
        texto: "Abriu a casa em 2020 com uma ideia simples: talento, criatividade e tempo para cada cliente.",
        foto: { src: fotoPepeu, alt: "O Pepeu, de chapéu preto e óculos escuros, de costas, olhando para o lado" },
      },
      {
        apelido: "Côco",
        nome: "", // só apelido até a autorização por escrito
        papel: "Barbeiro",
        // PENDENTE: confirmar este texto com ele
        texto: "O Coquinho, para os clientes. Acabamento caprichado e conversa boa do começo ao fim.",
        foto: { src: fotoCoco, alt: "O Côco, sorrindo, de óculos de armação redonda" },
      },
    ],
  },

  galeria: {
    id: "galeria",
    menu: "Cortes",
    sobretitulo: "Feito aqui",
    titulo: "Cortes da casa",
    intro: "Fotos de trabalhos e do espaço, publicadas pela própria barbearia.",
    itens: [
      { src: fotoDegrade, alt: "Corte com degradê baixo e topo texturizado, visto de perfil", legenda: "Degradê", formato: "alta" },
      { src: fotoFachada, alt: "Fachada da barbearia Pepeu Barber na Rua Umbu, 715, em Porto Alegre, com letreiro creme e moldura verde", legenda: "Rua Umbu, 715", formato: "alta" },
      { src: fotoTesoura, alt: "Mãos do barbeiro cortando cabelo com tesoura e pente vermelho", legenda: "Tesoura e pente", formato: "larga" },
      { src: fotoSocial, alt: "Corte social penteado para trás com barba curta, de perfil", legenda: "Social", formato: "alta" },
      { src: fotoMullet, alt: "Corte mullet com degradê nas laterais, de perfil", legenda: "Mullet", formato: "alta" },
      { src: fotoSalao, alt: "Barbeiro passando a máquina enquanto o cliente lê uma revista na cadeira", legenda: "Dia a dia", formato: "larga" },
    ],
  },

  // Comentários REAIS, coletados em 2026-12-02 nas páginas públicas (Booksy, Google Maps, Instagram).
  // PENDENTE: pedir à barbearia autorização para exibir (e, se quiserem, confirmar com os clientes).
  avaliacoes: {
    id: "avaliacoes",
    menu: "Avaliações",
    sobretitulo: "Quem senta na cadeira",
    titulo: "O que os clientes dizem",
    intro: "Clima leve, resenha e capricho no corte. Comentários do Booksy, do Google e do Instagram, do jeito que foram escritos.",
    notas: [
      { plataforma: "Booksy", nota: "5,0", total: 195, rotulo: "avaliações de clientes confirmados", link: BOOKSY },
      { plataforma: "Google", nota: "4,9", total: 56, rotulo: "avaliações no Google", link: "https://maps.app.goo.gl/pfY84J9vUeEWpfvm8" },
      { plataforma: "Instagram", total: 859, rotulo: "seguidores acompanhando os cortes", link: "https://www.instagram.com/pepeubarber/" },
    ],
    depoimentos: [
      {
        texto: "Corto com os guris há anos e não troco por nada. Atendimento diferenciado, clima leve e parceria de verdade, dá pra ver que os caras fazem o trabalho com paixão.",
        nome: "João C.", plataforma: "Google", quando: "maio de 2026", estrelas: 5,
      },
      {
        texto: "Melhor barbeiro da ZN! Atendimento excelente, ambiente bom e qualidade excelente nos serviços!",
        nome: "Lorenzo", plataforma: "Booksy", quando: "outubro de 2023", estrelas: 5, servico: "Combo cabelo + barba",
      },
      {
        texto: "Melhor barbearia de Porto Alegre, atendimento, resenha e corte de qualidade 👏",
        nome: "Thiago G.", plataforma: "Instagram", quando: "julho de 2026",
      },
      {
        texto: "Já cortei em diversas barbearias, e o resultado que a Pepeu Barber tem é raríssimo de se encontrar. Corte e atendimento excelentes, recomendo de olhos fechados!",
        nome: "Micael F.", plataforma: "Google", quando: "maio de 2026", estrelas: 5,
      },
      {
        texto: "Experiência muito boa. Ambiente confortável com cerva bem gelada, sem falar na qualidade dos profissionais",
        nome: "Lucas", plataforma: "Booksy", quando: "outubro de 2023", estrelas: 5, servico: "Combo cabelo + barba",
      },
      {
        texto: "Melhor barbearia que tem e não deve nada as “grandes marcas”, ótimo atendimento, resenha garantida, e muita qualidade no corte, tanto Pepeu quanto Coquinho.",
        nome: "Guilherme S.", plataforma: "Google", quando: "maio de 2026", estrelas: 5,
      },
    ],
  },

  faq: {
    id: "perguntas",
    menu: "Perguntas",
    titulo: "Perguntas frequentes",
    intro: "O que mais perguntam antes do primeiro horário.",
    itens: [
      {
        pergunta: "Como agendar um horário na Pepeu Barber?",
        resposta: "Pelo Booksy. Toque em “Agendar”, escolha o serviço, o barbeiro, o dia e a hora. Leva poucos toques, direto pelo celular.",
      },
      {
        pergunta: "Quanto custa o corte de cabelo?",
        resposta: "O corte de cabelo custa R$ 45 e leva cerca de 35 minutos. O combo de cabelo e barba sai por R$ 80, em cerca de 1h10. A tabela completa está em Serviços.",
      },
      {
        pergunta: "A barbearia abre no sábado?",
        resposta: "Abre, das 10h às 17h. Na semana: segunda, das 10h às 19h. Terça e quarta, das 9h30 às 19h. Quinta e sexta, das 9h30 às 20h. Domingo fechado.",
      },
      {
        pergunta: "Onde fica a Pepeu Barber?",
        resposta: "Na Rua Umbu, 715, loja 02, na zona norte de Porto Alegre (CEP 91350-100). A fachada tem letreiro creme com moldura verde.",
      },
      {
        pergunta: "Posso escolher o barbeiro?",
        resposta: "Pode. No Booksy você escolhe entre o Pepeu e o Côco, ou fica com o primeiro horário livre.",
      },
    ],
  },

  ctaFinal: {
    titulo: "A cadeira está te esperando.",
    texto: "De segunda a sábado, no horário que cabe na sua semana.",
    botao: "Agendar meu horário",
    notaReceio: "Você escolhe o barbeiro, o dia e a hora no Booksy.",
  },

  contato: {
    id: "onde",
    menu: "Onde fica",
    titulo: "Onde fica",
    intro: "Na Rua Umbu, zona norte de Porto Alegre.",
    endereco: "Rua Umbu, 715",
    complemento: "Loja 02 · Porto Alegre, RS · 91350-100",
    // Semana completa conforme o Booksy (2026-12-02)
    horarios: [
      { dia: "Segunda", hora: "10h às 19h" },
      { dia: "Terça e quarta", hora: "9h30 às 19h" },
      { dia: "Quinta e sexta", hora: "9h30 às 20h" },
      { dia: "Sábado", hora: "10h às 17h" },
      { dia: "Domingo", hora: "Fechado" },
    ],
    notaHorario: "Os horários livres de cada dia aparecem no Booksy.",
    mapa: { url: "https://maps.app.goo.gl/pfY84J9vUeEWpfvm8", texto: "Abrir no Google Maps" },
    instagram: { url: "https://www.instagram.com/pepeubarber/", texto: "@pepeubarber" },
  },

  ctaFixo: "Agendar no Booksy",

  rodape: {
    textoPrivacidade: "Política de privacidade",
    rotuloContato: "Contato",
    rotuloCnpj: "CNPJ",
    lema: "Barba, cabelo & bigode",
  },
};

// ---------- Ajudantes ----------

export function linksDoMenu(s: ConteudoSite) {
  const secoes = [s.servicos, s.trilha, s.equipe, s.galeria, s.faq];
  // Avaliações entram no menu logo depois de "Como funciona"
  if (s.avaliacoes.menu && s.avaliacoes.depoimentos.length) secoes.splice(2, 0, { ...s.avaliacoes, itens: s.avaliacoes.depoimentos } as never);
  const links = secoes
    .filter((x) => x.itens.length > 0 && x.menu)
    .map((x) => ({ href: caminho(`/#${x.id}`), texto: x.menu as string }));
  if (s.contato.menu) links.push({ href: caminho(`/#${s.contato.id}`), texto: s.contato.menu });
  return links;
}
