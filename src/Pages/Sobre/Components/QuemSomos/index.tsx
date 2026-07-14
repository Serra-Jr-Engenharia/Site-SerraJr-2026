import React from "react";
import Marquee from "react-fast-marquee";

const memberModules = import.meta.glob(
  "../../../../Assets/Membros/banner/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const MEMBER_IMAGES = Object.entries(memberModules).map(([path, url]) => {
  const filename = path.split("/").pop() ?? "";
  const rawName = filename.replace(/\.\w+$/, "");
  const name = rawName.split(/\s|\(|\[|-/)[0].trim() || "Membro";
  return { src: url as string, name };
});

const CARD_COLORS = [
  "bg-tertiary-fixed",
  "bg-primary-fixed",
  "bg-secondary-fixed-dim",
  "bg-error-container",
  "bg-surface-variant",
];

const ROTATIONS = [
  "-rotate-3",
  "rotate-2",
  "-rotate-1",
  "rotate-3",
  "-rotate-2",
];

const QuemSomos: React.FC = () => {
  return (
    <section
      aria-label="Quem nós somos"
      className="w-full orange-grid-bg border-y-[6px] border-black py-20 min-[1101px]:py-24 relative overflow-hidden"
    >
      {/* Carimbo "EJ FEDERADA" */}
      <div
        className="absolute top-16 right-8 min-[1101px]:top-24 min-[1101px]:right-20 z-20 -rotate-12 pointer-events-none"
        aria-hidden="true"
      >
        <div className="border-4 border-primary-container text-primary-container px-4 py-2 inline-flex flex-col items-center">
          <span className="font-black text-2xl min-[1101px]:text-3xl uppercase tracking-tight leading-none">
            EJ
          </span>
          <span className="font-black text-sm min-[1101px]:text-base uppercase tracking-widest leading-none mt-1">
            Federada
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop grid grid-cols-1 min-[1101px]:grid-cols-12 gap-gutter relative z-10 items-center">
        <div className="min-[1101px]:col-span-5 flex flex-col justify-center">
          <h2 className="text-[28px] min-[1101px]:text-[40px] font-black uppercase text-black bg-tertiary-fixed inline-block px-4 py-2 border-6 border-black shadow-brutalist-2 -rotate-2 w-fit">
            Quem Nós Somos?
          </h2>
        </div>
        <div className="relative min-[1101px]:col-span-7 bg-background p-8 border-6 border-black shadow-brutalist-heavy">
          {/* Fita adesiva no topo do card */}
          <div
            className="washi-tape bg-secondary-fixed-dim"
            aria-hidden="true"
          />
          <p className="text-lg min-[1101px]:text-xl font-bold text-black leading-relaxed">
            Trabalhamos com{" "}
            <span
              className="highlight-marker highlight-blue"
              style={{ animationDelay: "0.2s" }}
            >
              orientação direta de professores especializados
            </span>
            , o que nos garante{" "}
            <span
              className="highlight-marker highlight-orange"
              style={{ animationDelay: "0.5s" }}
            >
              rigor técnico e inovação
            </span>{" "}
            em cada projeto com um custo até{" "}
            <span
              className="highlight-marker highlight-yellow"
              style={{ animationDelay: "0.8s" }}
            >
              3x menor
            </span>{" "}
            que o mercado tradicional. Cada solução é desenvolvida{" "}
            <span
              className="highlight-marker highlight-blue"
              style={{ animationDelay: "1.1s" }}
            >
              sob medida
            </span>{" "}
            para o seu negócio, com acompanhamento próximo, personalização total
            e{" "}
            <span
              className="highlight-marker highlight-orange"
              style={{ animationDelay: "1.4s" }}
            >
              comprometimento
            </span>{" "}
            que grandes consultorias raramente oferecem.
          </p>
        </div>
      </div>

      <div className="mt-16 relative z-10">
        <div className="text-center mb-8">
          <span className="bg-primary-container text-white font-black text-sm min-[1101px]:text-base uppercase tracking-wider py-1.5 px-4 border-4 border-black shadow-brutalist-1 rotate-1 inline-block">
            Nossa Equipe
          </span>
        </div>
        <div
          className="overflow-hidden w-full py-10"
          role="region"
          aria-label="Fotos dos membros em rolagem"
        >
          <Marquee autoFill loop={0} speed={40} gradient={false}>
            {MEMBER_IMAGES.map((member, index) => (
              <div
                key={index}
                className={`shrink-0 mx-3 ${CARD_COLORS[index % CARD_COLORS.length]} ${ROTATIONS[index % ROTATIONS.length]} border-4 border-black shadow-brutalist-1 p-2 w-28 flex flex-col items-center gap-1.5 relative`}
              >
                <img
                  src={member.src}
                  alt={`Membro ${member.name}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover border-2 border-black block"
                />
                <span className="font-black text-xs uppercase text-black text-center leading-tight tracking-tight">
                  {member.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default QuemSomos;
