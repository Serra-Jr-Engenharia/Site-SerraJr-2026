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
    prompt: "M104 S210",
    headerColor: "bg-secondary-container",
    icon: "print",
    title: "Prototipagem",
    description:
      "Criação de protótipos e peças personalizadas usando impressoras 3D e fabricação de componentes específicos.",
    items: ["Impressão 3D FDM", "Impressão 3D Resina"],
  },
  {
    prompt: "M106 S255",
    headerColor: "bg-secondary-fixed-dim",
    icon: "styler",
    title: "Estamparia",
    description: "Estampagem de camisas e criação de materiais personalizados.",
    items: ["Camisas personalizadas", "Banners e adesivos"],
  },
  {
    prompt: "G28 X0 Y0",
    headerColor: "bg-primary-fixed",
    icon: "smartphone",
    title: "Automação e Robótica",
    description:
      "Desenvolvimento de sistemas automatizados e montagem de robôs.",
    items: ["Sistemas embarcados", "Robótica educacional"],
  },
  {
    prompt: "G01 X100 F500",
    headerColor: "bg-surface-variant",
    icon: "handyman",
    title: "Manufatura Mecânica",
    description:
      "Fabricação de peças usinadas com torno mecânico e operações de furação e corte.",
    items: ["Usinagem CNC", "Torno mecânico"],
  },
  {
    prompt: "M303 E0",
    headerColor: "bg-secondary-container",
    icon: "bolt",
    title: "Eletrônica e Soldagem",
    description:
      "Prototipagem e montagem de circuitos eletrônicos e soldagem de componentes.",
    items: ["Protoboard e PCB", "Soldagem SMD"],
  },
  {
    prompt: "G92 Z0",
    headerColor: "bg-secondary-fixed-dim",
    icon: "design_services",
    title: "Design de Produto",
    description:
      "Criação de desenhos técnicos e modelos 3D, desenvolvimento criativo de projetos.",
    items: ["Modelagem 3D", "Desenho Industrial"],
  },
  {
    prompt: "M03 S12000",
    headerColor: "bg-primary-fixed",
    icon: "content_cut",
    title: "Corte e Gravação",
    description:
      "Precisão no corte de diversos materiais utilizando máquinas CNC e produção de adesivos.",
    items: ["Corte a laser", "Gravação CNC"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section
      aria-label="Serviços do Serra Lab"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-primary text-white relative overflow-hidden"
    >
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-white/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>Nozzle: 210°C</span>
        <span>Bed: 60°C</span>
        <span>Layer: 124/180</span>
        <span>Fil: 12.4m</span>
      </div>
      <div
        className="absolute top-16 left-16 z-0 hidden desktop:flex items-center gap-4 text-white/10 select-none pointer-events-none -rotate-12"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-6xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          straighten
        </span>
        <span className="w-24 h-1 bg-white/10" />
        <span className="font-bold text-lg font-mono">150mm</span>
      </div>
      <div
        className="absolute bottom-20 left-12 desktop:bottom-32 desktop:left-20 z-0 hidden desktop:flex items-center gap-4 text-white/10 select-none pointer-events-none rotate-6"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-5xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          edit
        </span>
        <span className="font-bold text-base font-mono">2B · 0.3mm</span>
        <span className="w-16 h-1 bg-white/10" />
      </div>
      <div
        className="absolute top-1/3 left-8 z-0 hidden desktop:flex flex-col items-center gap-2 text-white/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-5xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          3d_rotation
        </span>
        <span className="w-1 h-20 bg-white/10" />
        <span className="font-bold text-sm font-mono tracking-widest">XYZ</span>
      </div>
      <div
        className="absolute bottom-12 right-12 desktop:bottom-24 desktop:right-24 z-0 hidden desktop:flex items-center gap-3 text-white/10 select-none pointer-events-none rotate-3"
        aria-hidden="true"
      >
        <span className="font-bold text-base font-mono">∅ 12.7</span>
        <span className="w-14 h-1 bg-white/10" />
        <span
          className="material-symbols-outlined text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          precision_manufacturing
        </span>
      </div>
      <div
        className="absolute top-1/2 right-12 z-0 hidden desktop:flex flex-col gap-2 text-white/10 select-none pointer-events-none -rotate-90 origin-right"
        aria-hidden="true"
      >
        <span className="font-bold text-xs tracking-[0.5em] uppercase font-mono">
          Section A-A
        </span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* 3D Printer Control Panel */}
        <div className="brutalist-card bg-primary p-0 overflow-hidden shadow-brutalist-3">
          {/* Panel Header */}
          <div className="bg-primary-container border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-serra-orange-light border-2 border-black" />
              <span className="w-4 h-4 bg-primary-fixed border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-white font-bold tracking-tight">
              <span>SERRALAB</span>
              <span className="text-white/50"> — </span>
              <span className="text-secondary-container">[impressao_3D.gcode]</span>
            </div>
            <div className="hidden desktop:flex items-center gap-2">
              <span className="material-symbols-outlined text-white text-base border-2 border-black bg-black px-0.5 hover:bg-white hover:text-black cursor-pointer">
                minimize
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-black bg-black px-0.5 hover:bg-white hover:text-black cursor-pointer">
                crop_square
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-black bg-black px-0.5 hover:bg-primary hover:text-white cursor-pointer">
                close
              </span>
            </div>
          </div>

          {/* Toolbar */}
          <div className="bg-surface-variant border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container cursor-pointer">
              play_arrow
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-fixed-dim cursor-pointer">
              pause
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-primary-fixed cursor-pointer">
              stop
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container cursor-pointer">
              refresh
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-white hover:bg-secondary-container cursor-pointer">
              thermostat
            </span>
          </div>

          {/* Body */}
          <div className="bg-primary p-6 desktop:p-10 dot-grid-bg-navy">
            {/* Status Panel */}
            <div className="mb-8 grid grid-cols-1 desktop:grid-cols-2 gap-6 font-mono text-sm desktop:text-base">
              {/* Left: Print Status */}
              <div className="border-4 border-black p-4 bg-primary-container text-white shadow-brutalist-1">
                <p className="text-serra-orange-light font-black mb-4 text-xs uppercase tracking-wider border-b-2 border-secondary-container/40 pb-2">
                  Status da Impressão
                </p>
                <div className="space-y-3 font-semibold">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Nozzle (Extrusora):</span>
                    <span className="text-secondary-container text-lg font-black bg-black px-2 border-2 border-black">
                      210°C
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Bed (Mesa):</span>
                    <span className="text-secondary-container text-lg font-black bg-black px-2 border-2 border-black">
                      60°C
                    </span>
                  </div>
                  <div className="mt-4 pt-2 border-t-2 border-white/10">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/70">Progresso:</span>
                      <span className="text-secondary-container font-black text-sm">82%</span>
                    </div>
                    <div className="w-full h-6 bg-black border-2 border-white/20 p-0.5 relative">
                      <div className="h-full w-[82%] bg-secondary-container transition-all" />
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-30 mix-blend-overlay"></div>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs mt-3">
                    <span className="text-white/70">Tempo Restante:</span>
                    <span className="text-secondary-container font-mono">2h 34m / 3h 10m</span>
                  </div>
                </div>
              </div>

              {/* Right: Layer Preview */}
              <div className="border-4 border-black p-4 bg-white flex flex-col items-center justify-center min-h-[220px] relative shadow-brutalist-1">
                <div className="absolute inset-4 border-2 border-dashed border-black/20" />
                <div className="relative w-32 h-32 border-6 border-black bg-primary flex items-center justify-center shadow-brutalist-2 hover:-translate-y-1 transition-transform">
                  <span className="material-symbols-outlined text-6xl text-white">
                    print
                  </span>
                  {/* Layer lines */}
                  <div className="absolute inset-2 flex flex-col justify-evenly">
                    <div className="h-0.5 bg-secondary-container opacity-70" />
                    <div className="h-0.5 bg-secondary-container opacity-70" />
                    <div className="h-0.5 bg-secondary-container opacity-70" />
                    <div className="h-0.5 bg-secondary-container opacity-90" />
                    <div className="h-0.5 bg-secondary-container opacity-90" />
                  </div>
                </div>
                <div className="flex gap-4 mt-6 text-xs text-black font-black font-mono bg-surface-variant px-3 py-1 border-2 border-black">
                  <span>Layer: 124/180</span>
                  <span className="text-primary/40">|</span>
                  <span>Fil: 12.4m</span>
                </div>
              </div>
            </div>

            {/* Service Cards - 4 + 3 grid */}
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6 relative z-10">
              {services.slice(0, 4).map((service) => (
                <div
                  key={service.title}
                  className="bg-white border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-white bg-black px-1 mr-1">{">"}</span> {service.prompt}
                    </span>
                  </div>
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-xl text-black uppercase tracking-tight pr-2">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-3xl text-black bg-surface-variant p-2 border-2 border-black rounded-full shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm text-black/80 font-medium mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 border-t-4 border-black pt-4 mt-auto">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 font-mono text-sm text-black font-bold"
                        >
                          <span className="text-serra-orange-dark material-symbols-outlined text-base">
                            check_circle
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Remaining 3 cards */}
            <div className="grid grid-cols-1 desktop:grid-cols-3 gap-6 mt-6 relative z-10">
              {services.slice(4).map((service) => (
                <div
                  key={service.title}
                  className="bg-white border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-white bg-black px-1 mr-1">{">"}</span> {service.prompt}
                    </span>
                  </div>
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-lg text-black uppercase tracking-tight pr-2">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-2xl text-black bg-surface-variant p-2 border-2 border-black rounded-full shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm text-black/80 font-medium mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 border-t-4 border-black pt-4 mt-auto">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-mono text-xs text-black font-bold"
                        >
                          <span className="text-serra-orange-dark material-symbols-outlined text-sm">
                            check_circle
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-8 text-sm desktop:text-base border-t-4 border-white/20 pt-4">
              <p className="text-secondary-container font-mono font-bold">
                <span className="text-secondary-container">sistema@lab</span>
                <span className="text-white">/status: </span>
                <span className="text-secondary-container">
                  "7 serviços disponíveis para fabricação"
                </span>
                <span className="inline-block w-3 h-4 bg-secondary-container align-middle animate-pulse ml-2" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicos;
