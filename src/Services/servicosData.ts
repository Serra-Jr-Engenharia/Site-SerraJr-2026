interface ServiceItem {
  name: string;
  description: string;
}

interface ServiceArea {
  id: 'computacao' | 'mecanica' | 'serraLab';
  title: string;
  icon: string;
  description: string;
  bgColor: string;
  headerBg: string;
  headerText: string;
  services: ServiceItem[];
  route: string;
}

const servicosData: ServiceArea[] = [
  {
    id: 'computacao',
    title: 'COMPUTAÇÃO',
    icon: 'devices',
    description: 'Sites, aplicativos web, sistemas sob medida e hardware embarcado.',
    bgColor: 'bg-primary-fixed',
    headerBg: 'bg-primary',
    headerText: 'text-white',
    services: [
      { name: 'Websites', description: 'Institucionais, portfólio, landing pages' },
      { name: 'Sistemas Web', description: 'Dashboards, CRUDs, plataformas' },
      { name: 'App Mobile', description: 'Aplicativos iOS/Android' },
      { name: 'Hardware', description: 'IoT e microcontroladores' },
    ],
    route: '/computacao',
  },
  {
    id: 'mecanica',
    title: 'MECÂNICA',
    icon: 'precision_manufacturing',
    description: 'Projetos mecânicos, modelagem 3D, prototipagem e simulação.',
    bgColor: 'bg-secondary-container',
    headerBg: 'bg-black',
    headerText: 'text-white',
    services: [
      { name: 'Projeto e Manutenção de Equipamentos', description: 'Análise estrutural, manutenção corretiva' },
      { name: 'Desenho Técnico e Industrial', description: 'Modelagem 3D CAD, desenho 2D ABNT' },
      { name: 'Prototipagem', description: 'Impressão 3D, usinagem rápida' },
      { name: 'Projetos de Automação', description: 'CLP, microcontroladores, Indústria 4.0' },
    ],
    route: '/mecanica',
  },
  {
    id: 'serraLab',
    title: 'SERRA LAB',
    icon: 'biotech',
    description: 'Pesquisa, inovação e projetos experimentais em engenharia.',
    bgColor: 'bg-secondary-container',
    headerBg: 'bg-black',
    headerText: 'text-white',
    services: [
      { name: 'Prototipagem', description: 'Impressão 3D FDM e resina' },
      { name: 'Estamparia', description: 'Camisas, banners e adesivos' },
      { name: 'Automação e Robótica', description: 'Sistemas embarcados, robótica educacional' },
      { name: 'Manufatura Mecânica', description: 'Usinagem CNC, torno mecânico' },
      { name: 'Eletrônica e Soldagem', description: 'Protoboard, PCB, soldagem SMD' },
      { name: 'Design e Desenvolvimento', description: 'Modelagem 3D, design de produto' },
      { name: 'Corte e Gravação', description: 'Corte a laser, gravação CNC' },
    ],
    route: '/serraLab',
  },
];

export type { ServiceArea, ServiceItem };
export default servicosData;
