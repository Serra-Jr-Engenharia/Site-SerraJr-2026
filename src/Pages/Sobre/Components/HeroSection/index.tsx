import React from "react";
import SobreImg from "../../../../Assets/SobreNos/centralrio.jpeg";

const HeroSection: React.FC = () => {
  return (
    <section aria-label="Apresentação" className="w-full dot-grid-bg-primary border-b-[6px] border-black py-20 min-[1101px]:py-32">
      <div className="max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop grid grid-cols-1 min-[1101px]:grid-cols-12 gap-gutter items-center">
      <div className="min-[1101px]:col-span-6 z-10">
        <div className="inline-block bg-tertiary-fixed text-black font-black text-sm uppercase tracking-wider py-1.5 px-3 border-4 border-black mb-6 shadow-brutalist-1">
          Nossa História
        </div>
        <h1 className="text-[40px] min-[1101px]:text-[64px] font-black text-white mb-6 uppercase leading-[0.9] tracking-tighter">
          A Serra Jr. Engenharia
        </h1>
        <p className="text-lg min-[1101px]:text-xl font-bold text-black bg-white p-6 border-4 border-black shadow-brutalist-2 leading-relaxed">
          Uma{" "}
          <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>empresa júnior</span>{" "}
          vinculada à UERJ - Instituto Politécnico do Rio de Janeiro, em Nova Friburgo, com{" "}
          <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.5s" }}>24 anos de atuação</span>{" "}
          e{" "}
          <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.8s" }}>mais de 30 projetos</span>{" "}
          entregues em{" "}
          <span className="highlight-marker highlight-yellow" style={{ animationDelay: "1.1s" }}>Engenharia Mecânica e de Computação</span>.
        </p>
      </div>

      <div className="min-[1101px]:col-span-6 relative">
        <div className="absolute inset-0 bg-secondary-container translate-x-4 translate-y-4 border-6 border-black" aria-hidden="true" />
        <img
          src={SobreImg}
          alt="Membros da Serra Jr. Engenharia participantes do CentralRio 2025"
          className="relative w-full h-[320px] min-[1101px]:h-[500px] object-cover border-6 border-black shadow-brutalist-heavy z-10"
        />
      </div>
      </div>
    </section>
  );
};

export default HeroSection;
