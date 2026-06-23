import React from "react";

const QuemSomos: React.FC = () => {
  return (
    <section aria-label="Quem nós somos" className="w-full bg-secondary-fixed-dim border-y-[6px] border-black py-20 min-[1101px]:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop grid grid-cols-1 min-[1101px]:grid-cols-12 gap-gutter relative z-10 items-center">
        <div className="min-[1101px]:col-span-5 flex flex-col justify-center">
          <h2 className="text-[28px] min-[1101px]:text-[40px] font-black uppercase text-black bg-tertiary-fixed inline-block px-4 py-2 border-6 border-black shadow-brutalist-2 -rotate-2 w-fit">
            Quem Nós Somos?
          </h2>
        </div>
        <div className="min-[1101px]:col-span-7 bg-background p-8 border-6 border-black shadow-brutalist-heavy">
          <p className="text-lg min-[1101px]:text-xl font-bold text-black leading-relaxed">
            Trabalhamos com orientação direta de professores especializados, o
            que nos garante rigor técnico e inovação em cada projeto com um
            custo até 3x menor que o mercado tradicional. Cada solução é
            desenvolvida sob medida para o seu negócio, com acompanhamento
            próximo, personalização total e comprometimento que grandes
            consultorias raramente oferecem.
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuemSomos;
