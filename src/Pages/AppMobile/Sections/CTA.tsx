import React from "react";
import { Link } from "react-router-dom";

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-margin-mobile min-[1101px]:px-margin-desktop bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 graph-paper-bg-dark opacity-20 z-0" />
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-[40px] min-[1101px]:text-[64px] font-black uppercase leading-[1.1] mb-8">
          Precisando de um<br />
          <span className="text-primary-fixed">app mobile?</span>
        </h2>
        <p className="text-lg min-[1101px]:text-xl text-surface-variant mb-12 max-w-2xl mx-auto">
          Deixe a nossa equipe transformar sua ideia em um aplicativo nativo de alta performance.
        </p>
        <Link
          to="/contatos"
          className="brutalist-button inline-flex items-center gap-3 bg-primary text-white text-xl px-10 py-6"
        >
          <span className="font-black uppercase tracking-wider">
            Solicitar Orçamento
          </span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
};

export default CTA;
