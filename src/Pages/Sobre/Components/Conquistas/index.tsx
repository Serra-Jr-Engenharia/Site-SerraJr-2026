import React from "react";

const AWARDS: { src: string; caption: string }[] = [];

const Conquistas: React.FC = () => {
  if (AWARDS.length === 0) return null;

  return (
    <section className="w-full max-w-[1100px] mx-auto my-20 px-5 box-border">
      <div className="flex flex-col items-center mb-12">
        <h2 className="font-poppins text-2xl font-bold text-serra-dark m-0 mb-2.5 tracking-wider uppercase max-[600px]:text-xl">Conquistas & Premiações</h2>
        <div className="w-[60px] h-1 rounded bg-gradient-to-r from-serra-orange to-serra-cyan" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5 max-[480px]:grid-cols-2 max-[480px]:gap-3.5">
        {AWARDS.map((award, index) => (
          <div key={index} className="relative bg-serra-dark rounded-xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.3)] aspect-square transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_36px_rgba(253,99,0,0.3)] hover:[&_img]:scale-105">
            <img src={award.src} alt={award.caption} className="w-full h-full object-cover block transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-serra-orange/75 to-transparent opacity-0 transition-opacity duration-300 flex items-end p-3.5 hover:opacity-100">
              <span className="font-poppins text-xs font-bold text-white tracking-wide uppercase">{award.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Conquistas;