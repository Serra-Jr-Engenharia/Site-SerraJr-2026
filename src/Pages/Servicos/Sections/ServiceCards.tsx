import { Link } from 'react-router-dom';
import servicosData from '../../../Services/servicosData';
import ServiceCard from '../Components/ServiceCard';

const ServiceCards: React.FC = () => {
  return (
    <div>
      <div className="grid grid-cols-3 max-desktop:grid-cols-1 gap-gutter">
        {servicosData.map((area) => (
          <ServiceCard key={area.id} area={area} />
        ))}
      </div>

      <div className="mt-8 brutalist-card bg-white flex max-desktop:flex-col items-center justify-between gap-4 px-8 py-10">
    <div aria-label="Cards de serviços">
          <span className="bg-secondary-fixed-dim border-3 border-black px-3 py-1 inline-block font-black text-sm">
            TEM UM PROJETO EM MENTE?
          </span>
          <p className="m-0 mt-3 text-base">Solicite um orçamento sem compromisso</p>
        </div>
        <Link
          to="/contatos"
          className="brutalist-button bg-secondary-container text-primary py-4 px-8 no-underline whitespace-nowrap text-base"
        >
          FAÇA SEU PROJETO →
        </Link>
      </div>
    </div>
  );
};

export default ServiceCards;
