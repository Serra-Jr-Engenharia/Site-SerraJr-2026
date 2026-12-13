import React from "react";
import Img from "../../../Assets/Mecanica/mecanicaImage.svg";

const Hero: React.FC = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center border-b-6 border-black overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg-navy z-0" />
      <div
        className="absolute top-8 left-8 desktop:top-16 desktop:left-16 z-[1] font-black text-white/10 text-[120px] desktop:text-[200px] leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        ⚙
      </div>
      <div
        className="absolute bottom-4 right-4 desktop:bottom-8 desktop:right-8 z-[1] font-black text-secondary-container/15 text-[80px] desktop:text-[140px] leading-none select-none pointer-events-none rotate-12"
        aria-hidden="true"
      >
        ⏣
      </div>
      <div
        className="absolute top-1/2 right-4 desktop:right-12 -translate-y-1/2 z-[1] hidden desktop:flex flex-col gap-1 font-mono text-[10px] text-white/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>0.1 mm</span>
        <span>± 0.05</span>
        <span>PLA/ABS</span>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop grid grid-cols-1 desktop:grid-cols-12 gap-gutter items-center">
        <div className="desktop:col-span-7 flex flex-col justify-center items-start py-12 desktop:py-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container border-2 border-black rounded-full mb-6 shadow-brutalist-1">
            <span className="material-symbols-outlined text-sm">print</span>
            <span className="font-black text-sm uppercase tracking-wider text-black">
              Prototipagem
            </span>
          </div>
          <h1 className="text-[48px] desktop:text-[72px] font-black text-white mb-6 uppercase leading-[1.1] tracking-tighter">
            Ideias que
            <br />
            <span className="text-black bg-secondary-container px-2 border-6 border-black shadow-brutalist-1 inline-block -rotate-1 mt-2">
              Tomam Forma
            </span>
          </h1>
          <p className="text-lg desktop:text-xl text-white max-w-2xl mb-8 border-l-6 border-secondary-container pl-6">
            Transformamos conceitos em{" "}
            <span
              className="highlight-marker highlight-yellow"
              style={{ animationDelay: "0.2s" }}
            >
              protótipos funcionais
            </span>
            com impressão 3D e usinagem CNC. Da{" "}
            <span
              className="highlight-marker highlight-orange"
              style={{ animationDelay: "0.5s" }}
            >
              validação ao produto final
            </span>
            , aceleramos o desenvolvimento do seu projeto com{" "}
            <span
              className="highlight-marker highlight-yellow"
              style={{ animationDelay: "0.8s" }}
            >
              prototipagem rápida
            </span>
            .
          </p>
          <a
            href="#servicos"
            className="brutalist-button bg-secondary-container text-primary px-8 py-4 inline-flex items-center gap-2"
          >
            Explorar Soluções
            <span className="material-symbols-outlined">arrow_downward</span>
          </a>
        </div>

        <div className="desktop:col-span-5 relative mt-12 desktop:mt-0 max-desktop:hidden flex items-center justify-center">
          <div className="relative w-full aspect-square border-6 border-black bg-surface-variant p-4 shadow-brutalist-2 rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="absolute inset-0 m-4 border-2 border-dashed border-black" />
            <img
              src={Img}
              alt="Prototipagem visualization"
              className="w-full h-full object-cover contrast-125 saturate-0 opacity-60"
            />
            <div className="absolute -top-6 -right-6 bg-secondary-container text-primary border-4 border-black px-4 py-2 font-black text-xs uppercase shadow-brutalist-1 rotate-12">
              PT v1.0
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
