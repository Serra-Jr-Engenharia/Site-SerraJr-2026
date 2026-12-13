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
    prompt: "cat ./analise_estrutural",
    headerColor: "bg-secondary-container",
    icon: "monitoring",
    title: "Análise Estrutural",
    description:
      "Avaliamos a integridade e resistência de estruturas e componentes mecânicos com softwares de elementos finitos. Identificamos pontos de falha e otimizamos o design para máxima segurança e desempenho.",
    items: ["Análise por Elementos Finitos", "Ensaios Mecânicos"],
  },
  {
    prompt: "cat ./manutencao",
    headerColor: "bg-secondary-fixed-dim",
    icon: "build",
    title: "Manutenção Corretiva e Preventiva",
    description:
      "Diagnosticamos falhas e executamos manutenções corretivas e preventivas em equipamentos industriais. Criamos planos de manutenção que reduzem paradas e aumentam a vida útil dos seus ativos.",
    items: ["Diagnóstico Técnico", "Plano de Manutenção"],
  },
  {
    prompt: "cat ./projeto_maquinas",
    headerColor: "bg-primary-fixed",
    icon: "precision_manufacturing",
    title: "Projeto de Máquinas",
    description:
      "Projetamos máquinas e equipamentos industriais do zero, considerando requisitos funcionais, normas técnicas e viabilidade de fabricação. Soluções personalizadas para processos produtivos específicos.",
    items: ["Dimensionamento Mecânico", "Seleção de Materiais"],
  },
  {
    prompt: "cat ./retrofit",
    headerColor: "bg-surface-variant",
    icon: "upgrade",
    title: "Reforma e Retrofit",
    description:
      "Modernizamos equipamentos antigos com novas tecnologias e componentes, aumentando produtividade e eficiência sem a necessidade de substituição completa. Mais performance por menos investimento.",
    items: ["Atualização Tecnológica", "Ganho de Performance"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section
      aria-label="Serviços de manutenção"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
    >
      <div className="absolute inset-0 graph-paper-bg opacity-30 z-0" />
      <GridMotionLayer variant="graph" />
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-black/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>⌀ 200.00 H7</span>
        <span>Rz 8.0</span>
        <span>± 0.10</span>
        <span>⏣ 4x M10</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="brutalist-card bg-primary p-0 overflow-hidden">
          <div className="bg-primary-container border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-serra-orange-light border-2 border-black" />
              <span className="w-4 h-4 bg-primary-fixed border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-secondary-container font-bold tracking-tight">
              <span className="text-primary-fixed">SERRACAD</span>
              <span className="text-surface-variant"> — </span>
              <span className="text-secondary-container">
                [manutencao_equipamentos.SLDPRT]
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

          <div className="bg-surface-variant border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              handyman
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              build
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              precision_manufacturing
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              upgrade
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              monitoring
            </span>
          </div>

          <div className="bg-primary p-6 desktop:p-10">
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
              {services.map((service) => (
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

            <div className="mt-8 text-sm desktop:text-base">
              <p className="text-secondary-container">
                <span className="text-primary-fixed">serra@mecanica</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">echo "4 módulos carregados"</span>
              </p>
              <p className="text-white mt-1">
                <span className="text-secondary-container">
                  4 módulos carregados
                </span>
              </p>
              <p className="text-secondary-container mt-3">
                <span className="text-primary-fixed">serra@mecanica</span>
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
