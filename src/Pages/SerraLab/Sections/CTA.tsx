import React from "react";
import { useNavigate } from "react-router-dom";

const CTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-32 px-margin-mobile desktop:px-margin-desktop bg-secondary-container text-primary diagonal-stripe-bg relative overflow-hidden flex flex-col items-center text-center">
      <div
        className="absolute -top-12 -left-12 w-64 h-64 border-6 border-black rounded-full opacity-20"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 border-6 border-black rotate-45 opacity-20"
        aria-hidden="true"
      />
      <div className="absolute top-16 right-16 z-[0] flex flex-col items-center gap-4 opacity-10 select-none pointer-events-none" aria-hidden="true">
        <span className="material-symbols-outlined text-[140px] text-black">rocket_launch</span>
      </div>
      <div className="absolute bottom-16 left-16 z-[0] flex items-center gap-3 opacity-10 select-none pointer-events-none" aria-hidden="true">
        <span className="material-symbols-outlined text-[100px] text-black">bolt</span>
      </div>
      <h2 className="text-[48px] desktop:text-[72px] font-black uppercase mb-8 relative z-10 max-w-4xl leading-[1.1] tracking-tighter">
        Quer colocar seu{" "}
        <span className="bg-primary text-secondary-container px-4">PROJETO</span>{" "}
        em prática?
      </h2>
      <p className="text-lg desktop:text-xl mb-12 max-w-2xl relative z-10">
        Nossa equipe do Serra Lab está pronta para prototipar, fabricar e dar vida às
        suas ideias com tecnologia maker de ponta.
      </p>
      <button
        onClick={() => navigate("/contatos")}
        className="brutalist-button bg-primary text-white px-12 py-6 text-xl desktop:text-2xl flex items-center gap-4 group relative z-10"
      >
        Entre em Contato
        <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
          arrow_forward
        </span>
      </button>
    </section>
  );
};

export default CTA;
