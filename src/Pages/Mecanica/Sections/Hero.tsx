import React from "react";
import Img from "../../../Assets/Mecanica/mecanicaImage.svg";

const Hero: React.FC = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center border-b-6 border-black overflow-hidden">
      <div className="absolute inset-0 bg-on-surface z-0" />
      {/* Gear symbol top-left */}
      <div className="absolute top-8 left-8 min-[1101px]:top-16 min-[1101px]:left-16 z-[1] font-black text-white/10 text-[120px] min-[1101px]:text-[200px] leading-none select-none pointer-events-none" aria-hidden="true">
        ⏣
      </div>
      {/* Projection symbol bottom-right */}
      <div className="absolute bottom-4 right-4 min-[1101px]:bottom-8 min-[1101px]:right-8 z-[1] font-black text-tertiary-fixed/15 text-[80px] min-[1101px]:text-[140px] leading-none select-none pointer-events-none rotate-12" aria-hidden="true">
        ⎔
      </div>
      {/* Technical dimension lines right side */}
      <div className="absolute top-1/2 right-4 min-[1101px]:right-12 -translate-y-1/2 z-[1] hidden min-[1101px]:flex flex-col gap-1 font-mono text-[10px] text-white/10 select-none pointer-events-none" aria-hidden="true">
        <span>⌀ 150.00</span>
        <span>± 0.05</span>
        <span>⏣ 8x M6</span>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop grid grid-cols-1 min-[1101px]:grid-cols-12 gap-gutter items-center">
        <div className="min-[1101px]:col-span-7 flex flex-col justify-center items-start py-12 min-[1101px]:py-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary-fixed border-2 border-black rounded-full mb-6 shadow-brutalist-1">
            <span className="material-symbols-outlined text-sm">build</span>
            <span className="font-black text-sm uppercase tracking-wider text-black">
              Projetos Mecânicos
            </span>
          </div>
          <h1 className="text-[48px] min-[1101px]:text-[72px] font-black text-white mb-6 uppercase leading-[1.1] tracking-tighter">
            Engenharia de
            <br />
            <span className="text-black bg-tertiary-fixed px-2 border-6 border-black shadow-brutalist-1 inline-block -rotate-1 mt-2">
              Mecânica
            </span>
          </h1>
          <p className="text-lg min-[1101px]:text-xl text-white max-w-2xl mb-8 border-l-6 border-secondary-container pl-6">
            Desenvolvemos{" "}
            <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>
              projetos mecânicos completos
            </span>
            , do conceito à execução, com{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.5s" }}>
              excelência em engenharia
            </span>
            . Da modelagem CAD à{" "}
            <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.8s" }}>
              usinagem final
            </span>
            , construímos a{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "1.1s" }}>
              solução que move
            </span>{" "}
            o seu negócio.
          </p>
          <a
            href="#servicos"
            className="brutalist-button bg-tertiary-fixed text-black px-8 py-4 inline-flex items-center gap-2"
          >
            Explorar Soluções
            <span className="material-symbols-outlined">arrow_downward</span>
          </a>
        </div>

        <div className="min-[1101px]:col-span-5 relative mt-12 min-[1101px]:mt-0 flex items-center justify-center">
          <div className="relative w-full aspect-square border-6 border-black bg-surface-variant p-4 shadow-brutalist-2 rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="absolute inset-0 m-4 border-2 border-dashed border-black" />
            <img
              src={Img}
              alt="Mechanical engineering visualization"
              className="w-full h-full object-cover contrast-125 saturate-0 opacity-60"
            />
            <div className="absolute -top-6 -right-6 bg-secondary-container text-black border-4 border-black px-4 py-2 font-black text-xs uppercase shadow-brutalist-1 rotate-12">
              CAD v2025
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
