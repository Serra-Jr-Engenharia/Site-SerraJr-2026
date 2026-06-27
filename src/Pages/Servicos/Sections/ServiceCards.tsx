import { Link } from 'react-router-dom';
import servicosData from '../../../Services/servicosData';
import ServiceCard from '../Components/ServiceCard';

const ServiceCards: React.FC = () => {
  return (
    <div>
      <div className="grid grid-cols-3 max-[1100px]:grid-cols-1 gap-gutter">
        {servicosData.map((area) => (
          <ServiceCard key={area.id} area={area} />
        ))}
      </div>

      <div className="mt-8 brutalist-card bg-white flex max-[1100px]:flex-col items-center justify-between gap-4">
        <div>
          <span className="bg-secondary-fixed-dim border-3 border-black px-2 py-0.5 inline-block font-black text-xs">
            TEM UM PROJETO EM MENTE?
          </span>
          <p className="m-0 mt-2 text-sm">Solicite um orçamento sem compromisso</p>
        </div>
        <Link
          to="/contatos"
          className="brutalist-button bg-primary text-white py-3 px-6 no-underline whitespace-nowrap"
        >
          FAÇA SEU PROJETO →
        </Link>
      </div>
    </div>
  );
};

export default ServiceCards;
