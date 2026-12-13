import React from "react";
import Img from "../../../Assets/Mecanica/mecanicaImage.svg";
import GridMotionLayer from "../../../Components/GridMotionLayer";

const Hero: React.FC = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center border-b-6 border-black overflow-hidden bg-background">
      <div className="absolute inset-0 graph-paper-bg opacity-40 z-0" />
      <GridMotionLayer variant="graph" />
      {/* Gear symbol top-left */}
      <div className="absolute top-8 left-8 desktop:top-16 desktop:left-16 z-[1] font-black text-black/5 text-[120px] desktop:text-[200px] leading-none select-none pointer-events-none" aria-hidden="true">
        ⏣
      </div>
      {/* Projection symbol bottom-right */}
      <div className="absolute bottom-4 right-4 desktop:bottom-8 desktop:right-8 z-[1] font-black text-secondary-container/20 text-[80px] desktop:text-[140px] leading-none select-none pointer-events-none rotate-12" aria-hidden="true">
        ⎔
      </div>
      {/* Technical dimension lines right side */}
      <div className="absolute top-1/2 right-4 desktop:right-12 -translate-y-1/2 z-[1] hidden desktop:flex flex-col gap-1 font-mono text-[10px] text-black/30 select-none pointer-events-none" aria-hidden="true">
        <span>⌀ 150.00</span>
        <span>± 0.05</span>
        <span>⏣ 8x M6</span>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop grid grid-cols-1 desktop:grid-cols-12 gap-gutter items-center">
        <div className="desktop:col-span-7 flex flex-col justify-center items-start py-12 desktop:py-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container border-4 border-black rounded-full mb-6 shadow-brutalist-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all">
            <span className="material-symbols-outlined text-sm text-primary">build</span>
            <span className="font-black text-sm uppercase tracking-wider text-primary">
              Projetos Mecânicos
            </span>
          </div>
          <h1 className="text-[48px] desktop:text-[72px] font-black text-black mb-6 uppercase leading-[1.1] tracking-tighter">
            Engenharia
            <br />
            <span className="text-white bg-primary px-3 border-6 border-black shadow-brutalist-2 inline-block -rotate-1 mt-2 hover:rotate-0 transition-transform">
              Mecânica
            </span>
          </h1>
          <p className="text-lg desktop:text-xl text-black max-w-2xl mb-8 border-l-6 border-secondary-container pl-6 font-medium">
            Desenvolvemos{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.2s" }}>
              projetos mecânicos completos
            </span>
            , do conceito à execução, com{" "}
            <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.5s" }}>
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
            className="brutalist-button bg-primary text-white px-8 py-4 inline-flex items-center gap-2 text-lg hover:bg-secondary-container hover:text-primary transition-colors"
          >
            Explorar Soluções
            <span className="material-symbols-outlined">arrow_downward</span>
          </a>
        </div>

        <div className="desktop:col-span-5 relative mt-12 desktop:mt-0 flex items-center justify-center">
          <div className="relative w-full aspect-square border-6 border-black bg-white p-4 shadow-brutalist-3 -rotate-2 hover:rotate-0 hover:shadow-brutalist-heavy transition-all duration-500">
            <div className="absolute inset-0 m-4 border-4 border-dashed border-black/30" />
            <img
              src={Img}
              alt="Mechanical engineering visualization"
              className="w-full h-full object-cover contrast-125 border-4 border-black bg-surface-variant p-4"
            />
            <div className="absolute -top-6 -right-6 bg-secondary-container text-primary border-4 border-black px-4 py-2 font-black text-sm uppercase shadow-brutalist-1 rotate-6">
              CAD v2025
            </div>
            <div className="absolute -bottom-4 -left-4 bg-secondary-fixed-dim text-black border-4 border-black px-3 py-1 font-mono text-xs uppercase shadow-brutalist-1 -rotate-6">
              ±0.01mm
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
