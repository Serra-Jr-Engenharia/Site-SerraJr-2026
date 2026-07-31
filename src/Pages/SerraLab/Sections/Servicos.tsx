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
    headerColor: "bg-tertiary-fixed",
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
    headerColor: "bg-tertiary-fixed",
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
    title: "Design e Desenvolvimento",
    description:
      "Criação de desenhos técnicos e modelos 3D, desenvolvimento de projetos de equipamentos.",
    items: ["Modelagem 3D", "Design de produto"],
  },
  {
    prompt: "M03 S12000",
    headerColor: "bg-primary-fixed",
    icon: "content_cut",
    title: "Corte e Gravação",
    description:
      "Precisão no corte de diversos materiais utilizando máquinas CNC e produção de adesivos personalizados.",
    items: ["Corte a laser", "Gravação CNC"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section
      aria-label="Serviços do Serra Lab"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-tertiary-fixed text-black relative overflow-hidden"
    >
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-on-surface/15 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>Nozzle: 210°C</span>
        <span>Bed: 60°C</span>
        <span>Layer: 124/180</span>
        <span>Fil: 12.4m</span>
      </div>
      <div
        className="absolute top-16 left-16 z-0 hidden desktop:flex items-center gap-4 text-on-surface/40 select-none pointer-events-none -rotate-12"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-6xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          straighten
        </span>
        <span className="w-24 h-1 bg-on-surface/40" />
        <span className="font-bold text-lg font-mono">150mm</span>
      </div>
      <div
        className="absolute bottom-20 left-12 desktop:bottom-32 desktop:left-20 z-0 hidden desktop:flex items-center gap-4 text-on-surface/40 select-none pointer-events-none rotate-6"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-5xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          edit
        </span>
        <span className="font-bold text-base font-mono">2B · 0.3mm</span>
        <span className="w-16 h-1 bg-on-surface/40" />
      </div>
      <div
        className="absolute top-1/3 left-8 z-0 hidden desktop:flex flex-col items-center gap-2 text-on-surface/40 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="material-symbols-outlined text-5xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          3d_rotation
        </span>
        <span className="w-1 h-20 bg-on-surface/40" />
        <span className="font-bold text-sm font-mono tracking-widest">XYZ</span>
      </div>
      <div
        className="absolute bottom-12 right-12 desktop:bottom-24 desktop:right-24 z-0 hidden desktop:flex items-center gap-3 text-on-surface/40 select-none pointer-events-none rotate-3"
        aria-hidden="true"
      >
        <span className="font-bold text-base font-mono">∅ 12.7</span>
        <span className="w-14 h-1 bg-on-surface/40" />
        <span
          className="material-symbols-outlined text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          precision_manufacturing
        </span>
      </div>
      <div
        className="absolute top-1/2 right-12 z-0 hidden desktop:flex flex-col gap-2 text-on-surface/40 select-none pointer-events-none -rotate-90 origin-right"
        aria-hidden="true"
      >
        <span className="font-bold text-xs tracking-[0.5em] uppercase font-mono">
          Section A-A
        </span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* 3D Printer Control Panel */}
        <div className="brutalist-card bg-black p-0 overflow-hidden">
          {/* Panel Header */}
          <div className="bg-on-surface border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-tertiary-fixed border-2 border-black" />
              <span className="w-4 h-4 bg-primary border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-tertiary-fixed font-bold tracking-tight">
              <span className="text-primary-fixed">SERRALAB</span>
              <span className="text-surface-variant"> — </span>
              <span className="text-tertiary-fixed">[impressao_3D.gcode]</span>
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

          {/* Toolbar */}
          <div className="bg-surface-variant border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              play_arrow
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              pause
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              stop
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              refresh
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              thermostat
            </span>
          </div>

          {/* Body */}
          <div className="bg-black p-6 desktop:p-10">
            {/* Status Panel */}
            <div className="mb-8 grid grid-cols-1 desktop:grid-cols-2 gap-6 font-mono text-sm desktop:text-base">
              {/* Left: Print Status */}
              <div className="border-2 border-surface-variant p-4">
                <p className="text-primary-fixed font-bold mb-4 text-xs uppercase tracking-wider">
                  Status da Impressão
                </p>
                <div className="space-y-3 text-white">
                  <div className="flex justify-between">
                    <span className="text-surface-variant">Nozzle:</span>
                    <span className="text-secondary-container font-bold">
                      210°C
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-variant">Bed:</span>
                    <span className="text-tertiary-fixed font-bold">60°C</span>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-surface-variant">Progresso:</span>
                      <span className="text-white">82%</span>
                    </div>
                    <div className="w-full h-4 bg-surface-variant border border-black">
                      <div className="h-full w-[82%] bg-tertiary-fixed transition-all" />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs mt-2">
                    <span className="text-surface-variant">Tempo:</span>
                    <span className="text-white">2h 34m / 3h 10m</span>
                  </div>
                </div>
              </div>

              {/* Right: Layer Preview */}
              <div className="border-2 border-surface-variant p-4 bg-linear-to-b from-surface-variant to-background flex flex-col items-center justify-center min-h-50 relative">
                <div className="absolute inset-4 border border-dashed border-black opacity-20" />
                <div className="relative w-32 h-32 border-4 border-black bg-primary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-6xl text-black">
                    print
                  </span>
                  {/* Layer lines */}
                  <div className="absolute inset-2 flex flex-col justify-evenly">
                    <div className="h-0.5 bg-black/30" />
                    <div className="h-0.5 bg-black/30" />
                    <div className="h-0.5 bg-black/30" />
                    <div className="h-0.5 bg-black/30" />
                    <div className="h-0.5 bg-black/30" />
                  </div>
                </div>
                <div className="flex gap-4 mt-4 text-xs text-on-surface-variant font-mono">
                  <span>Layer: 124/180</span>
                  <span>Fil: 12.4m</span>
                </div>
              </div>
            </div>

            {/* Service Cards - 4 + 3 grid */}
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
              {services.slice(0, 4).map((service) => (
                <div
                  key={service.title}
                  className="bg-background border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
                >
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-primary">$</span> {service.prompt}
                    </span>
                  </div>
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-3xl text-black"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 border-t-4 border-black pt-4 mt-auto">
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

            {/* Remaining 3 cards */}
            <div className="grid grid-cols-1 desktop:grid-cols-3 gap-6 mt-6">
              {services.slice(4).map((service) => (
                <div
                  key={service.title}
                  className="bg-background border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
                >
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-primary">$</span> {service.prompt}
                    </span>
                  </div>
                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-3xl text-black"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 border-t-4 border-black pt-4 mt-auto">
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

            {/* Footer */}
            <div className="mt-8 text-sm desktop:text-base">
              <p className="text-tertiary-fixed">
                <span className="text-primary-fixed">serra@lab</span>
                <span className="text-surface-variant">:</span>
                <span className="text-tertiary-fixed">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">
                  echo "7 serviços disponíveis"
                </span>
              </p>
              <p className="text-white mt-1">
                <span className="text-tertiary-fixed">
                  7 serviços disponíveis
                </span>
              </p>
              <p className="text-tertiary-fixed mt-3">
                <span className="text-primary-fixed">serra@lab</span>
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
