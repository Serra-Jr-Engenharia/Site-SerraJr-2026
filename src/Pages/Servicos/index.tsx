import Hero from './Sections/Hero';
import ServiceCards from './Sections/ServiceCards';

const Servicos: React.FC = () => {
  return (
    <div aria-label="Serviços" className="bg-background text-on-background flex flex-col w-full">
      <section className="diagonal-stripe-bg px-margin-desktop max-[1100px]:px-margin-mobile py-16">
        <div className="max-w-7xl mx-auto w-full">
          <Hero />
          <ServiceCards />
        </div>
      </section>
    </div>
  );
};

export default Servicos;
