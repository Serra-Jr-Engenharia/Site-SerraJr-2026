import React from "react";

interface ServiceCard {
  headerColor: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
}

const services: ServiceCard[] = [
  {
    headerColor: "bg-tertiary-fixed",
    icon: "language",
    title: "Websites",
    description:
      "Desenvolvemos do zero um site pensado exclusivamente para atender as necessidades do seu negócio. Utilizamos das ferramentas mais modernas do mercado para criar uma solução única que irá alavancar a visibilidade do seu produto!",
    items: ["Landing Pages", "Portfólios Corporativos"],
  },
  {
    headerColor: "bg-secondary-fixed-dim",
    icon: "dataset",
    title: "Sistemas Web",
    description:
      "Com auxílio das mais completas linguagens de programação, fornecemos aplicativos e sistemas próprios para a sua empresa que irão acelerar e auxiliar internamente no gerenciamento e desenvolvimento do seu negócio.",
    items: ["ERPs e CRMs Customizados", "Dashboards Analíticos"],
  },
  {
    headerColor: "bg-primary-fixed",
    icon: "smartphone",
    title: "App Mobile",
    description:
      "Soluções nativas e híbridas projetadas para a melhor experiência do usuário em dispositivos móveis.",
    items: ["iOS & Android", "Integração com APIs"],
  },
  {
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
    <section
      id="servicos"
      className="py-24 px-margin-mobile min-[1101px]:px-margin-desktop dot-grid-bg-yellow"
    >
      <div className="max-w-7xl mx-auto">
        <div className="border-b-6 border-black pb-8 mb-16 flex flex-col min-[1101px]:flex-row min-[1101px]:items-end min-[1101px]:justify-between gap-8">
          <div>
            <h2 className="text-[32px] min-[1101px]:text-[40px] font-black text-black uppercase mb-4">
              Nossos <span className="text-primary">Serviços</span>
            </h2>
            <p className="text-base text-on-surface-variant max-w-xl">
              Módulos de{" "}
              <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.2s" }}>
                engenharia de software
              </span>{" "}
              desenvolvidos{" "}
              <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.5s" }}>
                sob medida
              </span>{" "}
              para{" "}
              <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.8s" }}>
                otimizar processos
              </span>{" "}
              e{" "}
              <span className="highlight-marker highlight-blue" style={{ animationDelay: "1.1s" }}>
                escalar operações
              </span>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 min-[1101px]:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="brutalist-card bg-background flex flex-col"
            >
              <div
                className={`${service.headerColor} border-b-6 border-black p-6 flex justify-between items-center`}
              >
                <h3 className="font-black text-2xl text-black uppercase">
                  {service.title}
                </h3>
                <span
                  className="material-symbols-outlined text-4xl text-black"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {service.icon}
                </span>
              </div>
              <div className="p-8 flex-1">
                <p className="text-base text-on-surface-variant mb-6">
                  {service.description}
                </p>
                <ul className="space-y-4 border-t-6 border-black pt-6">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-black text-sm uppercase text-black"
                    >
                      <span className="w-2 h-2 bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicos;
