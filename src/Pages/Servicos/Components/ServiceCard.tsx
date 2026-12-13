import { Link } from 'react-router-dom';
import type { ServiceArea } from '../../../Services/servicosData';

interface ServiceCardProps {
  area: ServiceArea;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ area }) => {
  return (
    <div className={`brutalist-card ${area.bgColor} flex flex-col`}>
      <div className={`${area.headerBg} ${area.headerText} px-5 py-4 border-b-6 border-black`}>
        <span className="material-symbols-outlined text-3xl block mb-1" aria-hidden="true">
          {area.icon}
        </span>
        <h3 className="m-0 font-black tracking-tighter">{area.title}</h3>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="m-0 mb-4 text-sm">{area.description}</p>
        <ul className="m-0 mb-auto pl-5 text-sm">
          {area.services.map((svc) => (
            <li key={svc.name}>
              <strong>{svc.name}</strong> — {svc.description}
            </li>
          ))}
        </ul>
        <Link
          to={area.route}
          className="mt-4 flex items-center gap-2 font-black text-sm text-primary hover:text-serra-orange-dark no-underline hover:underline transition-colors"
        >
          VER DETALHES →
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
