import React, { useState, useEffect } from "react";

const Projetos: React.FC = () => {
  const [, setItemsPerPage] = useState(6);

  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width <= 500) setItemsPerPage(1);
      else if (width <= 770) setItemsPerPage(2);
      else if (width <= 820) setItemsPerPage(3);
      else if (width <= 1030) setItemsPerPage(4);
      else setItemsPerPage(6);
    };
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  return (
    <section id="projetos" className="py-24 px-margin-mobile min-[1101px]:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden">
      <div className="absolute inset-0 graph-paper-bg opacity-30 z-0" />
      <div className="absolute top-12 left-8 min-[1101px]:left-16 z-[0] font-mono text-black/8 text-[100px] min-[1101px]:text-[150px] leading-none select-none pointer-events-none rotate-[-4deg]" aria-hidden="true">⌀</div>
      <div className="absolute bottom-12 right-8 min-[1101px]:bottom-20 min-[1101px]:right-16 z-[0] font-mono text-[11px] text-black/10 select-none pointer-events-none leading-relaxed" aria-hidden="true">
        <span>{"{"}</span><br/>
        <span>{"  \"status\": \"building\""}</span><br/>
        <span>{"}"}</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <h2 className="text-[32px] min-[1101px]:text-[40px] font-black text-black uppercase mb-12">
          Nossos{" "}
          <span className="bg-on-surface text-surface px-4 py-1 inline-block rotate-1">Projetos</span>
        </h2>
        <div className="bg-background border-4 border-black p-12 shadow-brutalist-2 max-w-2xl mx-auto">
          <span className="material-symbols-outlined text-6xl text-primary mb-4 block">construction</span>
          <h3 className="text-2xl font-black uppercase mb-2">Em Breve</h3>
          <p className="text-lg text-on-surface-variant">
            Estamos preparando nosso portfólio de projetos para exibir aqui.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projetos;
