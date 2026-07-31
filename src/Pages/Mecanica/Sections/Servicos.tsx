import React from "react";

interface ServiceCard {
  prompt: string;
  headerColor: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
}

const services: ServiceCard[] = [
  {
    prompt: "cat ./equipamentos",
    headerColor: "bg-tertiary-fixed",
    icon: "handyman",
    title: "Projeto e Manutenção de Equipamentos",
    description:
      "Desenvolvemos equipamentos personalizados para atender às demandas dos clientes. Nosso time analisa a fundo as necessidades, passando por todas as etapas do projeto: estudo detalhado, desenho técnico, criação de protótipos, execução e manutenção.",
    items: ["Análise estrutural", "Manutenção corretiva"],
  },
  {
    prompt: "cat ./desenho_tecnico",
    headerColor: "bg-secondary-fixed-dim",
    icon: "drawing",
    title: "Desenho Técnico e Industrial",
    description:
      "Com auxílio de programas CAD, a Serra Jr oferece serviços de desenhos de peças e maquinários, em 2D e 3D, para dar vida ao conceito proposto pelo cliente seguindo todas as normas necessárias nesse processo tão significante de um projeto.",
    items: ["Modelagem 3D CAD", "Desenho 2D ABNT"],
  },
  {
    prompt: "cat ./prototipagem",
    headerColor: "bg-primary-fixed",
    icon: "3d_printing",
    title: "Prototipagem",
    description:
      "Transformamos conceitos em protótipos funcionais com impressoras 3D e técnicas de usinagem rápida, permitindo testes e validações antes da produção final.",
    items: ["Impressão 3D", "Usinagem rápida"],
  },
  {
    prompt: "cat ./automacao",
    headerColor: "bg-surface-variant",
    icon: "settings_ethernet",
    title: "Projetos de Automação",
    description:
      "Com base na demanda do cliente, criamos projetos de automação e otimização de tarefas, focando no melhor aproveitamento do tempo. Utilizamos estudos detalhados e protótipos com microcontroladores, CLPs e tecnologias da Indústria 4.0.",
    items: ["CLP e Microcontroladores", "Indústria 4.0"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section
      aria-label="Serviços de mecânica"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-primary text-white relative overflow-hidden"
    >
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-white/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>⌀ 45.00 H7</span>
        <span>Rz 6.3</span>
        <span>± 0.02</span>
        <span>⏣ 4x M8</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* CAD Interface Window */}
        <div className="brutalist-card bg-black p-0 overflow-hidden">
          {/* CAD Header Bar */}
          <div className="bg-on-surface border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-tertiary-fixed border-2 border-black" />
              <span className="w-4 h-4 bg-primary border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-tertiary-fixed font-bold tracking-tight">
              <span className="text-primary-fixed">SERRACAD</span>
              <span className="text-surface-variant"> — </span>
              <span className="text-tertiary-fixed">
                [projeto_servicos.SLDPRT]
              </span>
            </div>
            <div className="hidden desktop:flex items-center gap-2">
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                minimize
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                crop_square
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                close
              </span>
            </div>
          </div>

          {/* CAD Toolbar */}
          <div className="bg-surface-variant border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              straight
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              circle
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              straighten
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              expand_content
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              draft
            </span>
          </div>

          {/* CAD Body */}
          <div className="bg-black p-6 desktop:p-10">
            {/* CAD workspace header */}
            <div className="mb-8 grid grid-cols-1 desktop:grid-cols-2 gap-6 font-mono text-sm desktop:text-base">
              {/* Feature Tree */}
              <div className="border-2 border-surface-variant p-4">
                <p className="text-primary-fixed font-bold mb-3 text-xs uppercase tracking-wider">
                  Feature Tree
                </p>
                <div className="text-white leading-relaxed space-y-1">
                  <p className="text-tertiary-fixed font-bold">
                    Part1 (padrão)
                  </p>
                  <p className="pl-4 text-surface-variant">├── Annotations</p>
                  <p className="pl-4 text-surface-variant">
                    ├── Material [Steel]
                  </p>
                  <p className="pl-4 text-primary-fixed">├── Planes</p>
                  <p className="pl-8 text-surface-variant">├── Top Plane</p>
                  <p className="pl-8 text-surface-variant">├── Front Plane</p>
                  <p className="pl-8 text-surface-variant">└── Right Plane</p>
                  <p className="pl-4 text-tertiary-fixed">├── Extrude1</p>
                  <p className="pl-4 text-tertiary-fixed">├── Cut1</p>
                  <p className="pl-4 text-tertiary-fixed">├── Fillet1</p>
                  <p className="pl-4 text-tertiary-fixed">└── Chamfer1</p>
                </div>
              </div>

              {/* 3D Viewport */}
              <div className="border-2 border-surface-variant p-4 bg-linear-to-b from-surface-variant to-background flex flex-col items-center justify-center min-h-60 relative">
                <div className="absolute inset-4 border border-dashed border-black opacity-20" />
                {/* 3D solid representation */}
                <div className="relative w-36 h-36 bg-primary-fixed border-4 border-black rotate-[30deg_skewX(-10deg)]">
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-black rounded-full" />
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-black rounded-full" />
                  <div className="absolute top-2 left-2 w-8 h-8 border-2 border-black rounded-full bg-background" />
                </div>
                {/* Dimension lines */}
                <span className="absolute bottom-12 left-6 font-mono text-[10px] text-black font-bold bg-background px-1">
                  100mm
                </span>
                <span className="absolute top-6 right-10 font-mono text-[10px] text-black font-bold bg-background px-1">
                  50mm
                </span>
                <span className="absolute top-12 right-16 font-mono text-[10px] text-black font-bold bg-background px-1">
                  ⌀20mm
                </span>
                <p className="mt-4 font-mono text-xs text-on-surface-variant">
                  {">"} Sólido modelado com 4 operações
                </p>
              </div>
            </div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-background border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
                >
                  {/* Card header with prompt */}
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-primary">$</span> {service.prompt}
                    </span>
                  </div>

                  {/* Card title row */}
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-xl text-black uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-4xl text-black"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-base text-on-surface-variant mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3 border-t-4 border-black pt-4 mt-auto">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 font-mono text-sm text-black"
                        >
                          <span className="text-primary font-bold shrink-0">
                            {"//"}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* CAD status bar footer */}
            <div className="mt-8 text-sm desktop:text-base">
              <p className="text-tertiary-fixed">
                <span className="text-primary-fixed">serra@mecanica</span>
                <span className="text-surface-variant">:</span>
                <span className="text-tertiary-fixed">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">echo "4 módulos carregados"</span>
              </p>
              <p className="text-white mt-1">
                <span className="text-tertiary-fixed">
                  4 módulos carregados
                </span>
              </p>
              <p className="text-tertiary-fixed mt-3">
                <span className="text-primary-fixed">serra@mecanica</span>
                <span className="text-surface-variant">:</span>
                <span className="text-tertiary-fixed">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="inline-block w-4 h-5 bg-tertiary-fixed align-middle animate-pulse" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicos;
