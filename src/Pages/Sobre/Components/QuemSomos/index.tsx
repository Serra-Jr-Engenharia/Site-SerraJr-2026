import React from "react";
import Marquee from "react-fast-marquee";

const memberModules = import.meta.glob("../../../../Assets/Membros/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

const MEMBER_IMAGES = Object.entries(memberModules).map(([path, url]) => {
  const filename = path.split("/").pop() ?? "";
  const rawName = filename.replace(/\.\w+$/, "");
  const name = rawName.split(/\s|\(|\[|-/)[0].trim() || "Membro";
  const isPresident = filename.toUpperCase().includes("GABRIELLE");
  return { src: url as string, name, isPresident };
});

const CARD_COLORS = [
  "bg-tertiary-fixed",
  "bg-primary-fixed",
  "bg-secondary-fixed-dim",
  "bg-error-container",
  "bg-surface-variant",
];

const ROTATIONS = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

const QuemSomos: React.FC = () => {
  return (
    <section
      aria-label="Quem nós somos"
      className="w-full bg-secondary-fixed-dim border-y-[6px] border-black py-20 min-[1101px]:py-24 relative overflow-hidden"
    >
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

      <div className="mt-16 relative z-10">
        <div className="text-center mb-8">
          <span className="bg-primary-container text-white font-black text-sm min-[1101px]:text-base uppercase tracking-wider py-1.5 px-4 border-4 border-black shadow-brutalist-1 rotate-1 inline-block">
            Nossa Equipe
          </span>
        </div>
        <div className="overflow-hidden w-full py-10" role="region" aria-label="Fotos dos membros em rolagem">
          <Marquee autoFill loop={0} speed={40} gradient={false}>
            {MEMBER_IMAGES.map((member, index) => (
              <div
                key={index}
                className={`shrink-0 mx-3 ${CARD_COLORS[index % CARD_COLORS.length]} ${ROTATIONS[index % ROTATIONS.length]} border-4 border-black shadow-brutalist-1 p-2 w-28 flex flex-col items-center gap-1.5 relative`}
              >
                {member.isPresident && (
                  <div className="absolute -top-4 -right-4 bg-tertiary-fixed border-[3px] border-black shadow-brutalist-1 w-8 h-8 flex items-center justify-center z-10">
                    <span className="material-symbols-outlined text-black text-base" aria-label="Presidente" style={{ fontVariationSettings: "'FILL' 1" }}>
                      crown
                    </span>
                  </div>
                )}
                <img
                  src={member.src}
                  alt={`Membro ${member.name}${member.isPresident ? " — Presidente" : ""}`}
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
