import React from "react";
// Reutilizando uma imagem existente ou placeholder
import Img from "../../../Assets/Computacao/comp1.png";

const Hero: React.FC = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center border-b-6 border-black overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg-navy z-0" />
      {/* Symbol top-left */}
      <div className="absolute top-8 left-8 desktop:top-16 desktop:left-16 z-[1] font-black text-white/10 text-[120px] desktop:text-[200px] leading-none select-none pointer-events-none" aria-hidden="true">
        {"</>"}
      </div>
      {/* Symbol bottom-right */}
      <div className="absolute bottom-4 right-4 desktop:bottom-8 desktop:right-8 z-[1] font-black text-secondary-container/20 text-[80px] desktop:text-[140px] leading-none select-none pointer-events-none rotate-12" aria-hidden="true">
        @
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop grid grid-cols-1 desktop:grid-cols-12 gap-gutter items-center">
        <div className="desktop:col-span-7 flex flex-col justify-center items-start py-12 desktop:py-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-fixed border-2 border-black rounded-full mb-6 shadow-brutalist-1">
            <span className="material-symbols-outlined text-sm">language</span>
            <span className="font-black text-sm uppercase tracking-wider text-black">
              Criação de Websites
            </span>
          </div>
          <h1 className="text-[48px] desktop:text-[72px] font-black text-white mb-6 uppercase leading-[1.1] tracking-tighter">
            Seu Negócio
            <br />
            <span className="text-primary bg-secondary-container px-3 border-6 border-black shadow-brutalist-1 inline-block -rotate-1 mt-2">
              Na Internet
            </span>
          </h1>
          <p className="text-lg desktop:text-xl text-white max-w-2xl mb-8 border-l-6 border-secondary-container pl-6">
            Desenvolvemos{" "}
            <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>
              websites profissionais
            </span>
            , focados em conversão e usabilidade. Da criação de{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.5s" }}>
              landing pages
            </span>{" "}
            a{" "}
            <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.8s" }}>
              sites institucionais
            </span>
            , nós construímos a sua{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "1.1s" }}>
              vitrine digital
            </span>.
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
              alt="Website development visualization"
              className="w-full h-full object-cover contrast-125 saturate-0 opacity-60"
            />
            <div className="absolute -top-6 -right-6 bg-secondary-container text-primary border-4 border-black px-4 py-2 font-black text-xs uppercase shadow-brutalist-1 rotate-12">
              WEB v2.0
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
