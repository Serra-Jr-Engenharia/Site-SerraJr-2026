import React from "react";

interface CultureCard {
  icon: string;
  title: string;
  body: React.ReactNode;
  badgeColor: string;
  offset?: boolean;
}

const CARDS: CultureCard[] = [
  {
    icon: "flag",
    title: "Missão",
    badgeColor: "bg-tertiary-fixed",
    body: (
      <p className="text-base font-medium text-black leading-relaxed">
        Promover o desenvolvimento e evolução dos acadêmicos para que sejam
        capazes de impactar e agregar valores às pessoas e empresas de Nova
        Friburgo e região, através de projetos mecânicos e de computação.
      </p>
    ),
  },
  {
    icon: "visibility",
    title: "Visão",
    badgeColor: "bg-primary-fixed",
    offset: true,
    body: (
      <p className="text-base font-medium text-black leading-relaxed">
        Idealizar nossa empresa como exemplo em inovação e qualidade de
        serviços.
      </p>
    ),
  },
  {
    icon: "diamond",
    title: "Valores",
    badgeColor: "bg-secondary-fixed-dim",
    body: (
      <ul className="text-base font-medium text-black space-y-2">
        <li className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
            bolt
          </span>
          Dedicação por excelência
        </li>
        <li className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
            bolt
          </span>
          Gestão segura
        </li>
        <li className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
            bolt
          </span>
          Impactar nossa era
        </li>
        <li className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
            bolt
          </span>
          Evolução constante
        </li>
        <li className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
            bolt
          </span>
          Responsabilidade com os clientes
        </li>
      </ul>
    ),
  },
];

const Cultura: React.FC = () => {
  return (
    <section aria-label="Nossa cultura: missão, visão e valores" className="w-full dark-grid-bg border-t-[8px] border-primary-container border-b-[8px] border-primary-container py-20 min-[1101px]:py-24">
      <div className="max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop">
        <h2 className="text-[32px] min-[1101px]:text-[56px] font-black uppercase mb-12 min-[1101px]:mb-16 text-center text-primary-fixed tracking-tighter">
          Nossa Cultura
        </h2>
        <div className="grid grid-cols-1 min-[1101px]:grid-cols-12 gap-8">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className={`min-[1101px]:col-span-4 bg-white border-6 border-black shadow-brutalist-3 p-8 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-heavy transition-all relative ${
                card.offset ? "min-[1101px]:translate-y-8" : ""
              }`}
            >
              <div
                className={`absolute -top-6 -left-6 ${card.badgeColor} border-4 border-black shadow-brutalist-2 z-10 flex items-center justify-center w-16 h-16`}
              >
                <span className="material-symbols-outlined text-black text-3xl" aria-hidden="true">
                  {card.icon}
                </span>
              </div>
              <h3 className="text-2xl font-black mb-4 mt-4 uppercase text-black tracking-tight">
                {card.title}
              </h3>
              {card.body}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cultura;
