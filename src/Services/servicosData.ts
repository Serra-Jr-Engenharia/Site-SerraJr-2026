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
      { name: 'Modelagem 3D', description: 'SolidWorks, AutoCAD' },
      { name: 'Prototipagem', description: 'Impressão 3D, CNC' },
      { name: 'Simulação', description: 'Elementos finitos, CFD' },
      { name: 'Projetos Mecânicos', description: 'Peças, estruturas, sistemas' },
    ],
    route: '/mecanica',
  },
  {
    id: 'serraLab',
    title: 'SERRA LAB',
    icon: 'biotech',
    description: 'Pesquisa, inovação e projetos experimentais em engenharia.',
    bgColor: 'bg-tertiary-fixed',
    headerBg: 'bg-black',
    headerText: 'text-white',
    services: [
      { name: 'P&D', description: 'Projetos de pesquisa aplicada' },
      { name: 'Inovação', description: 'Novas tecnologias e metodologias' },
      { name: 'Consultoria', description: 'Análise técnica especializada' },
      { name: 'Workshops', description: 'Treinamentos e capacitação' },
    ],
    route: '/serraLab',
  },
];

export type { ServiceArea, ServiceItem };
export default servicosData;
