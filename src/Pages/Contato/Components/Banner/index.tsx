import React from 'react'

const HeroSection: React.FC = () => {
  return (
    <div className="flex flex-col items-start text-left gap-6 w-full">
      <span className="inline-block bg-tertiary-fixed text-black font-black text-sm uppercase tracking-wider py-1.5 px-3 border-4 border-black shadow-brutalist-1 -rotate-2">
        CONTATO
      </span>
      <h1 className="text-black font-black uppercase text-5xl min-[1101px]:text-7xl tracking-tighter leading-none">
        FALE CONOSCO
      </h1>
      <p className="text-black/70 text-lg min-[1101px]:text-xl font-bold max-w-2xl">
        Pronto para iniciar seu próximo projeto de engenharia? Preencha o formulário abaixo ou entre em contato diretamente. Nossa equipe de especialistas está pronta para transformar suas ideias em estruturas sólidas.
      </p>
    </div>
  )
}

export default HeroSection
