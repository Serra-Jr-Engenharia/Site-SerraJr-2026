const Hero: React.FC = () => {
  return (
    <div aria-label="Herói de serviços" className="mb-12">
      <span className="bg-secondary-container text-primary border-4 border-black shadow-brutalist-1 px-3 py-1 inline-block -rotate-1 font-black text-xs mb-4">
        SERRA JR ENGENHARIA
      </span>
      <h1 className="font-black text-6xl max-desktop:text-3xl tracking-tighter leading-none m-0 mb-3">
        NOSSOS <br />SERVIÇOS
      </h1>
      <p className="text-on-background/70 text-base m-0 max-w-xl">
        Soluções completas em engenharia e tecnologia para o seu projeto
      </p>
    </div>
  );
};

export default Hero;
