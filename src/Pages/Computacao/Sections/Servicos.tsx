import React from "react";
import { Link } from "react-router-dom";

interface ServiceCard {
  prompt: string;
  headerColor: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  route?: string;
}

const services: ServiceCard[] = [
  {
    prompt: "npm run websites",
    headerColor: "bg-secondary-container",
    icon: "language",
    title: "Websites",
    description:
      "Desenvolvemos do zero um site pensado exclusivamente para atender as necessidades do seu negócio. Utilizamos das ferramentas mais modernas do mercado para criar uma solução única que irá alavancar a visibilidade do seu produto!",
    items: ["Landing Pages", "Portfólios Corporativos"],
    route: "/websites",
  },
  {
    prompt: "npm run sistemas",
    headerColor: "bg-secondary-fixed-dim",
    icon: "dataset",
    title: "Sistemas Web",
    description:
      "Com auxílio das mais completas linguagens de programação, fornecemos aplicativos e sistemas próprios para a sua empresa que irão acelerar e auxiliar internamente no gerenciamento e desenvolvimento do seu negócio.",
    items: ["ERPs e CRMs Customizados", "Dashboards Analíticos"],
    route: "/sistemas-web",
  },
  {
    prompt: "npm run mobile",
    headerColor: "bg-primary-fixed",
    icon: "smartphone",
    title: "App Mobile",
    description:
      "Soluções nativas e híbridas projetadas para a melhor experiência do usuário em dispositivos móveis.",
    items: ["iOS & Android", "Integração com APIs"],
    route: "/app-mobile",
  },
  {
    prompt: "npm run hardware",
    headerColor: "bg-surface-variant",
    icon: "memory",
    title: "Hardware",
    description:
      "Integração profunda entre software e componentes físicos, criando sistemas embarcados e soluções IoT.",
    items: ["Internet das Coisas (IoT)", "Automação Industrial"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section aria-label="Serviços de computação"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop orange-grid-bg relative overflow-hidden"
    >
      <div className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-[0] flex flex-col gap-2 font-mono text-[10px] text-black/10 select-none pointer-events-none" aria-hidden="true">
        <span>10110001</span>
        <span>11001110</span>
        <span>00111010</span>
        <span>11100101</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Terminal Window */}
        <div className="brutalist-card bg-primary p-0 overflow-hidden">
          {/* Terminal Header Bar */}
          <div className="bg-primary-container border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-serra-orange-light border-2 border-black" />
              <span className="w-4 h-4 bg-primary-fixed border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-secondary-container font-bold tracking-tight">
              <span className="text-primary-fixed">serra@computacao</span>
              <span className="text-surface-variant">:</span>
              <span className="text-secondary-container">~/servicos</span>
              <span className="text-surface-variant">$</span>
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

          {/* Terminal Body */}
          <div className="bg-primary p-6 desktop:p-10 font-mono">
            {/* Intro lines */}
            <div className="mb-8 text-sm desktop:text-base leading-relaxed">
              <p className="text-secondary-container">
                <span className="text-primary-fixed">serra@computacao</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">ls ./servicos</span>
              </p>
              <p className="text-white mt-1">
                <span className="text-secondary-container">{">"}</span> Listando módulos de{" "}
                <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>
                  engenharia de software
                </span>{" "}
                desenvolvidos{" "}
                <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.5s" }}>
                  sob medida
                </span>{" "}
                para{" "}
                <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.8s" }}>
                  otimizar processos
                </span>{" "}
                e{" "}
                <span className="highlight-marker highlight-yellow" style={{ animationDelay: "1.1s" }}>
                  escalar operações
                </span>
                <span className="text-white">.</span>
              </p>
            </div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
              {services.map((service) => {
                const cardContent = (
                  <>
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
                      <h3 className="font-black text-2xl text-black uppercase tracking-tight">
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
                            <span className="text-primary font-bold shrink-0">{"//"}</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      {service.route ? (
                        <div className="mt-4 pt-4 border-t-4 border-black flex items-center justify-between">
                          <span className="font-black text-sm text-black uppercase tracking-wider">
                            Ver Detalhes
                          </span>
                          <span className="material-symbols-outlined text-xl text-primary">
                            arrow_forward
                          </span>
                        </div>
                      ) : (
                        <div className="mt-4 pt-4 border-t-4 border-black">
                          <span className="inline-flex items-center gap-1 bg-surface-variant border-2 border-black px-2 py-1 font-mono text-xs text-black font-bold uppercase">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            Página em breve
                          </span>
                        </div>
                      )}
                    </div>
                  </>
                );

                const cardClass = "bg-background border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:translate-y-[-2px] transition-all duration-200 flex flex-col overflow-hidden";

                return service.route ? (
                  <Link
                    key={service.title}
                    to={service.route}
                    className={`${cardClass} hover:border-primary cursor-pointer`}
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <div
                    key={service.title}
                    className={cardClass}
                  >
                    {cardContent}
                  </div>
                );
              })}
            </div>

            {/* Terminal footer line */}
            <div className="mt-8 text-sm desktop:text-base">
              <p className="text-secondary-container">
                <span className="text-primary-fixed">serra@computacao</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">echo "4 módulos encontrados"</span>
              </p>
              <p className="text-white mt-1">
                <span className="text-secondary-container">4 módulos encontrados</span>
              </p>
              <p className="text-secondary-container mt-3">
                <span className="text-primary-fixed">serra@computacao</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="inline-block w-4 h-5 bg-secondary-container align-middle animate-pulse" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicos;