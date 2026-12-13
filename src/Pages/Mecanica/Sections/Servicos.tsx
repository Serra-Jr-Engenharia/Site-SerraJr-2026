import React from "react";
import GridMotionLayer from "../../../Components/GridMotionLayer";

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
    prompt: "render ./equipamentos",
    headerColor: "bg-secondary-container",
    icon: "handyman",
    title: "Projeto e Manutenção",
    description:
      "Desenvolvemos equipamentos personalizados para atender às demandas dos clientes. Nosso time analisa a fundo as necessidades, passando por todas as etapas do projeto: estudo detalhado, desenho técnico, criação de protótipos, execução e manutenção.",
    items: ["Análise estrutural", "Manutenção corretiva"],
  },
  {
    prompt: "render ./desenho_tecnico",
    headerColor: "bg-secondary-fixed-dim",
    icon: "drawing",
    title: "Desenho Técnico e Industrial",
    description:
      "Com auxílio de programas CAD, a Serra Jr oferece serviços de desenhos de peças e maquinários, em 2D e 3D, para dar vida ao conceito proposto pelo cliente seguindo todas as normas necessárias nesse processo tão significante de um projeto.",
    items: ["Modelagem 3D CAD", "Desenho 2D ABNT"],
  },
  {
    prompt: "render ./prototipagem",
    headerColor: "bg-primary-fixed",
    icon: "3d_printing",
    title: "Prototipagem Rápida",
    description:
      "Transformamos conceitos em protótipos funcionais com impressoras 3D e técnicas de usinagem rápida, permitindo testes e validações antes da produção final.",
    items: ["Impressão 3D", "Usinagem rápida"],
  },
  {
    prompt: "render ./automacao",
    headerColor: "bg-secondary-container",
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
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-primary dot-grid-bg-navy text-white relative overflow-hidden"
    >
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-white/15 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>⌀ 45.00 H7</span>
        <span>Rz 6.3</span>
        <span>± 0.02</span>
        <span>⏣ 4x M8</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* CAD Interface Window */}
        <div className="brutalist-card bg-background p-0 overflow-hidden shadow-brutalist-3">
          {/* CAD Header Bar */}
          <div className="bg-surface-variant border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-serra-orange-light border-2 border-black" />
              <span className="w-4 h-4 bg-primary border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-black font-bold tracking-tight">
              <span>SERRACAD</span>
              <span className="text-black/50"> — </span>
              <span>
                [projeto_servicos.SLDPRT]
              </span>
            </div>
            <div className="hidden desktop:flex items-center gap-2">
              <span className="material-symbols-outlined text-black text-base border-2 border-black px-0.5 hover:bg-black hover:text-white cursor-pointer transition-colors">
                minimize
              </span>
              <span className="material-symbols-outlined text-black text-base border-2 border-black px-0.5 hover:bg-black hover:text-white cursor-pointer transition-colors">
                crop_square
              </span>
              <span className="material-symbols-outlined text-black text-base border-2 border-black px-0.5 hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
                close
              </span>
            </div>
          </div>

          {/* CAD Toolbar */}
          <div className="bg-primary-fixed border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
              straight
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
              circle
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
              straighten
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
              expand_content
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container hover:text-primary cursor-pointer transition-colors">
              draft
            </span>
          </div>

          {/* CAD Body */}
          <div className="relative overflow-hidden bg-background p-6 desktop:p-10 graph-paper-bg">
            <GridMotionLayer variant="graph" density="compact" />
            {/* CAD workspace header */}
            <div className="relative z-10 mb-8 grid grid-cols-1 desktop:grid-cols-2 gap-6 font-mono text-sm desktop:text-base">
              {/* Feature Tree */}
              <div className="border-4 border-black bg-white p-4 shadow-brutalist-1">
                <p className="text-black font-black mb-3 text-xs uppercase tracking-wider border-b-2 border-black pb-2">
                  Árvore de Projetos (Feature Tree)
                </p>
                <div className="text-black leading-relaxed space-y-1 font-semibold">
                  <p className="text-primary font-black">
                    Servicos_Mecanica (padrão)
                  </p>
                  <p className="pl-4 text-black/70">├── Annotations</p>
                  <p className="pl-4 text-black/70">
                    ├── Material [Aço 1045]
                  </p>
                  <p className="pl-4 text-serra-orange-dark font-bold">├── Planos de Referência</p>
                  <p className="pl-8 text-black/70">├── Top Plane</p>
                  <p className="pl-8 text-black/70">├── Front Plane</p>
                  <p className="pl-8 text-black/70">└── Right Plane</p>
                  <p className="pl-4 text-serra-orange-dark font-bold">├── Extrusão 1 (Projetos)</p>
                  <p className="pl-4 text-serra-orange-dark font-bold">├── Corte 1 (Usinagem)</p>
                  <p className="pl-4 text-serra-orange-dark font-bold">├── Filete 1 (Automação)</p>
                  <p className="pl-4 text-serra-orange-dark font-bold">└── Chanfro 1 (Montagem)</p>
                </div>
              </div>

              {/* 3D Viewport */}
              <div className="border-4 border-black bg-white p-4 flex flex-col items-center justify-center min-h-[280px] relative shadow-brutalist-1">
                <div className="absolute inset-4 border-2 border-dashed border-black/20" />
                {/* 3D solid representation */}
                <div className="relative w-36 h-36 bg-secondary-container border-6 border-black rotate-[30deg_skewX(-10deg)] shadow-brutalist-2 hover:rotate-[20deg_skewX(-5deg)] transition-transform duration-500">
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary border-4 border-black rounded-full shadow-brutalist-1" />
                  <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-primary-fixed border-4 border-black rounded-full shadow-brutalist-1" />
                  <div className="absolute top-2 left-2 w-10 h-10 border-4 border-black rounded-full bg-white shadow-inner" />
                </div>
                {/* Dimension lines */}
                <span className="absolute bottom-12 left-6 font-mono text-[10px] text-black font-bold bg-secondary-fixed-dim px-2 border-2 border-black">
                  100mm
                </span>
                <span className="absolute top-6 right-10 font-mono text-[10px] text-white font-bold bg-primary px-2 border-2 border-black">
                  50mm
                </span>
                <span className="absolute top-12 right-16 font-mono text-[10px] text-black font-bold bg-secondary-container px-2 border-2 border-black">
                  ⌀20mm
                </span>
                <p className="mt-8 font-mono text-xs text-black/60 bg-white px-2">
                  {">"} Sólido modelado com precisão absoluta
                </p>
              </div>
            </div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6 relative z-10">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-white border-4 border-black shadow-brutalist-2 hover:shadow-brutalist-3 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Card header with prompt */}
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-white bg-black px-1 mr-1">{">"}</span> {service.prompt}
                    </span>
                  </div>

                  {/* Card title row */}
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-xl text-black uppercase tracking-tight pr-4">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-4xl text-black bg-primary-fixed p-2 border-4 border-black rounded-full shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-base text-black/80 font-medium mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3 border-t-4 border-black pt-4 mt-auto">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 font-mono text-sm text-black font-bold"
                        >
                          <span className="text-serra-orange-dark material-symbols-outlined text-base">
                            check_box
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
            <div className="relative z-10 mt-8 text-sm desktop:text-base border-t-4 border-black pt-4 bg-white p-4 shadow-brutalist-1">
              <p className="text-black font-bold font-mono">
                <span className="text-serra-orange-dark">sistema@cad</span>
                <span className="text-black">/status: </span>
                <span className="text-primary">"4 componentes renderizados com sucesso"</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicos;
