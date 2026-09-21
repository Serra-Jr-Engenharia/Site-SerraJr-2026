export interface ServiceCard {
  icon: string;
  label: string;
}

export interface Slide {
  badge: string;
  badgeColor: string;
  cardColor: string;
  cardColors: string[];
  titleParts: { before: string; highlight: string; after: string };
  subtitle: string;
  cards: ServiceCard[];
  portfolioUrl: string;
}

export const SLIDES: Slide[] = [
  {
    badge: "COMPUTAÇÃO",
    badgeColor: "bg-secondary-container text-white",
    cardColor: "bg-white",
    cardColors: [
      "bg-[#f5f2ed]", // cinza quente — texto preto legível
      "bg-white",
      "bg-[#f5f2ed]",
      "bg-white",
    ],
    titleParts: {
      before: "CONSTRUINDO TECNOLOGIA QUE",
      highlight: "TRANSFORMA",
      after: "IDEIAS EM REALIDADE",
    },
    subtitle:
      "Engenharia de software de ponta, desenvolvida por estudantes focados em inovação brutal.",
    cards: [
      { icon: "language", label: "Desenvolvimento de Websites" },
      { icon: "settings_suggest", label: "Sistemas Personalizados" },
      { icon: "smartphone", label: "Aplicativos Mobile" },
      { icon: "memory", label: "Desenvolvimento de Hardware" },
    ],
    portfolioUrl: "/websites#projetos",
  },
  {
    badge: "MECÂNICA",
    badgeColor: "bg-primary-container text-white",
    cardColor: "bg-secondary-container",
    cardColors: [
      "bg-white",
      "bg-[#f5f2ed]",
      "bg-white",
      "bg-[#f5f2ed]",
    ],
    titleParts: {
      before: "ENGENHARIA MECÂNICA QUE",
      highlight: "MOVE",
      after: "INDÚSTRIAS E IDEIAS",
    },
    subtitle:
      "Projetos, manutenção e prototipagem com precisão técnica que transformam desafios em soluções.",
    cards: [
      { icon: "build", label: "Projeto e Manutenção de Equipamentos" },
      { icon: "precision_manufacturing", label: "Projetos de Automação" },
      { icon: "architecture", label: "Desenho Técnico e Industrial" },
      { icon: "view_in_ar", label: "Prototipagem 3D" },
    ],
    portfolioUrl: "/desenho-tecnico#projetos",
  },
  {
    badge: "SERRA LAB",
    badgeColor: "bg-secondary-container text-white",
    cardColor: "bg-white",
    cardColors: [
      "bg-[#f5f2ed]",
      "bg-white",
      "bg-[#f5f2ed]",
      "bg-white",
    ],
    titleParts: {
      before: "FABRICAÇÃO DIGITAL QUE APROXIMA IDEIAS DO",
      highlight: "MUNDO REAL",
      after: "",
    },
    subtitle:
      "Laboratório de inovação com impressão 3D, CNC e eletrônica para criar soluções sob medida.",
    cards: [
      { icon: "view_in_ar", label: "Prototipagem 3D" },
      { icon: "content_cut", label: "Corte e Gravação CNC" },
      { icon: "electrical_services", label: "Eletrônica e Soldagem" },
      { icon: "smart_toy", label: "Automação e Robótica" },
    ],
    portfolioUrl: "/prototipagem#projetos",
  },
];
