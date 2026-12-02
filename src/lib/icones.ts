// Desenhos dos ícones (SVG de traço, 24 x 24). Ficam num arquivo .ts para o tipo
// IconeNome poder ser usado no conteúdo (site.ts) e o editor avisar se o nome não existir.
// Para criar um ícone novo: acrescente uma linha aqui com o atributo "d" do <path>.
export const ICONES = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  estrela: "M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z",
  coracao: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  escudo: "M12 3l7 3v5.5c0 4.3-3 7.9-7 9.5-4-1.6-7-5.2-7-9.5V6z",
  relogio: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  calendario: "M4 7h16v13H4zM4 11h16M8 4v4M16 4v4",
  mapa: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  casa: "M4 11l8-7 8 7M6 9.5V20h12V9.5",
  mao: "M7 11V6.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V6a1.5 1.5 0 0 1 3 0v7.5c0 4-2.5 7-6.5 7S5 18 4 15.5L3 13a1.5 1.5 0 0 1 2.6-1.4L7 13.5",
  pessoa: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1-3.8 4-5.5 7.5-5.5s6.5 1.7 7.5 5.5",
  conversa: "M4 5h16v11H9l-5 4z",
  seta: "M5 12h14M13 6l6 6-6 6",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8 18.7zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2z",
} as const;

export type IconeNome = keyof typeof ICONES;
