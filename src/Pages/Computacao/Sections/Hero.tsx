import React from "react";
import Img from "../../../Assets/Computacao/comp1.png";
import GridMotionLayer from "../../../Components/GridMotionLayer";

const Hero: React.FC = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center border-b-6 border-black overflow-hidden bg-background">
      <div className="absolute inset-0 blueprint-bg opacity-30 z-0" />
      <GridMotionLayer variant="blueprint" />
      <div className="absolute top-8 left-8 desktop:top-16 desktop:left-16 z-[1] font-black text-black/5 text-[120px] desktop:text-[200px] leading-none select-none pointer-events-none" aria-hidden="true">
        {"< />"}
      </div>
      <div className="absolute bottom-4 right-4 desktop:bottom-8 desktop:right-8 z-[1] font-black text-secondary-container/30 text-[80px] desktop:text-[140px] leading-none select-none pointer-events-none rotate-12" aria-hidden="true">
        {"{ }"}
      </div>
      <div className="absolute top-1/2 right-4 desktop:right-12 -translate-y-1/2 z-[1] hidden desktop:flex flex-col gap-1 font-mono text-[10px] text-black/20 select-none pointer-events-none" aria-hidden="true">
        <span>01001000</span>
        <span>01100101</span>
        <span>01101100</span>
        <span>01101100</span>
        <span>01101111</span>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop grid grid-cols-1 desktop:grid-cols-12 gap-gutter items-center">
        <div className="desktop:col-span-7 flex flex-col justify-center items-start py-12 desktop:py-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container border-4 border-black rounded-full mb-6 shadow-brutalist-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all">
            <span className="material-symbols-outlined text-sm">terminal</span>
            <span className="font-black text-sm uppercase tracking-wider text-black">
              Arquitetura Digital
            </span>
          </div>
          <h1 className="text-[48px] desktop:text-[72px] font-black text-black mb-6 uppercase leading-[1.1] tracking-tighter">
            Engenharia de
            <br />
            <span className="text-white bg-primary px-3 border-6 border-black shadow-brutalist-2 inline-block -rotate-1 mt-2 hover:rotate-0 transition-transform">
              Computação
            </span>
          </h1>
          <p className="text-lg desktop:text-xl text-black max-w-2xl mb-8 border-l-6 border-secondary-container pl-6 font-medium">
            Desenvolvemos{" "}
            <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>
              soluções digitais robustas
            </span>
            , escaláveis e de{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.5s" }}>
              alta performance
            </span>
            . Da estruturação de banco de dados à{" "}
            <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.8s" }}>
              interface do usuário
            </span>
            , construímos o{" "}
            <span className="highlight-marker highlight-orange" style={{ animationDelay: "1.1s" }}>
              motor que impulsiona
            </span>{" "}
            o seu negócio.
          </p>
          <a
            href="#servicos"
            className="brutalist-button bg-secondary-container text-primary px-8 py-4 inline-flex items-center gap-2 text-lg hover:bg-primary hover:text-white transition-colors"
          >
            Explorar Soluções
            <span className="material-symbols-outlined">arrow_downward</span>
          </a>
        </div>

        <div className="desktop:col-span-5 relative mt-12 desktop:mt-0 flex items-center justify-center">
          <div className="relative w-full aspect-square border-6 border-black bg-primary p-4 shadow-brutalist-3 rotate-2 hover:rotate-0 hover:shadow-brutalist-heavy transition-all duration-500">
            <div className="absolute inset-0 m-4 border-4 border-dashed border-white/25" />
            <img
              src={Img}
              alt="Technical computer engineering visualization"
              className="w-full h-full object-cover contrast-110 border-4 border-black bg-white"
            />
            <div className="absolute -top-6 -right-6 bg-secondary-container text-primary border-4 border-black px-4 py-2 font-black text-sm uppercase shadow-brutalist-1 rotate-12">
              V 4.2.0
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary-fixed text-black border-4 border-black px-4 py-2 font-mono text-xs uppercase shadow-brutalist-1 -rotate-6">
              {"<script>"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;

