import React, { useState, useRef, useEffect } from "react";
import LogoSiteSerra from "../../../../Assets/Global/LogoSiteSerraJr.svg";
import { Link, NavLink, useNavigate, useMatch } from "react-router-dom";

interface ServiceItem {
  label: string;
  to: string;
  icon: string;
}

interface ServiceGroup {
  label?: string;
  bgColor?: string;
  items: ServiceItem[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    label: "COMPUTAÇÃO",
    bgColor: "bg-white",
    items: [
      { label: "Websites", to: "/websites", icon: "language" },
      { label: "Sistemas Web", to: "/sistemas-web", icon: "dashboard" },
      { label: "App Mobile", to: "/app-mobile", icon: "smartphone" },
    ],
  },
  {
    label: "MECÂNICA",
    bgColor: "bg-surface-variant",
    items: [
      { label: "Manut. Equipamentos", to: "/manutencao-equipamentos", icon: "handyman" },
      { label: "Desenho Técnico", to: "/desenho-tecnico", icon: "straighten" },
      { label: "Prototipagem", to: "/prototipagem", icon: "print" },
      { label: "Automação", to: "/automacao", icon: "settings_ethernet" },
    ],
  },
];

const AREAS_ITEMS = [
  { label: "COMPUTAÇÃO", to: "/computacao", icon: "computer" },
  { label: "MECÂNICA", to: "/mecanica", icon: "settings" },
  { label: "SERRA LAB", to: "/serraLab", icon: "science" },
];

const DesktopNavBar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<'areas' | 'servicos' | null>(null);
  const areasContainerRef = useRef<HTMLLIElement>(null);
  const servicosContainerRef = useRef<HTMLLIElement>(null);
  const navigate = useNavigate();
  const isHome = useMatch("/");
  const isSobre = useMatch("/SobreNos");

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const clickedOutsideAreas = areasContainerRef.current && !areasContainerRef.current.contains(target);
      const clickedOutsideServicos = servicosContainerRef.current && !servicosContainerRef.current.contains(target);
      
      if (clickedOutsideAreas && clickedOutsideServicos) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between flex-1 w-full max-desktop:hidden">
      <Link to="/" className="bg-primary-container border-[6px] border-black shadow-brutalist-1 p-1.5 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all">
        <img className="w-32 h-auto block" src={LogoSiteSerra} alt="Logo Serra Jr. Engenharia - página inicial" />
      </Link>

      <ul className="flex items-center gap-6 list-none m-0 p-0">
        <li className="flex justify-center items-center list-none">
          <NavLink to="/" className={({ isActive }) => `text-black font-black text-base uppercase px-2 py-1 border-b-4 border-black no-underline transition-all ${isActive ? 'bg-secondary-container text-white' : 'border-transparent hover:bg-primary-container hover:text-white hover:border-black hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-1'}`} aria-current={isHome ? "page" : undefined}>HOME</NavLink>
        </li>
        <li className="flex justify-center items-center list-none">
          <NavLink to="/SobreNos" className={({ isActive }) => `text-black font-black text-base uppercase px-2 py-1 no-underline transition-all ${isActive ? 'bg-secondary-container text-white border-b-4 border-black' : 'border-[3px] border-transparent hover:bg-primary-container hover:text-white hover:border-black hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-1'}`} aria-current={isSobre ? "page" : undefined}>SOBRE NÓS</NavLink>
        </li>
        <li className="flex justify-center items-center list-none relative" ref={areasContainerRef}>
          <button
            type="button"
            onClick={() => setOpenMenu(prev => prev === 'areas' ? null : 'areas')}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpenMenu(null);
            }}
            aria-expanded={openMenu === 'areas'}
            aria-haspopup="true"
            aria-label={openMenu === 'areas' ? "Fechar menu de áreas" : "Abrir menu de áreas"}
            className="flex justify-center items-center cursor-pointer group bg-transparent border-0 p-0"
          >
            <div className="flex justify-center items-center">
              <p className={`text-black font-black text-base uppercase px-2 py-1 border-[3px] transition-all ${openMenu === 'areas' ? 'bg-primary-container text-white border-black -translate-x-1 -translate-y-1 shadow-brutalist-1' : 'border-transparent group-hover:bg-primary-container group-hover:text-white group-hover:border-black group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-brutalist-1'}`}>ÁREAS</p>
              <span className={`material-symbols-outlined text-black text-lg transition-transform duration-300 ${openMenu === 'areas' ? 'rotate-180' : ''}`} aria-hidden="true">
                expand_more
              </span>
            </div>
          </button>

          <div className={`absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 min-w-56 w-max bg-white border-[6px] border-black shadow-brutalist-3 overflow-hidden z-50 ${openMenu === 'areas' ? 'opacity-100 visible pointer-events-auto animate-[fade-down_0.25s_ease_forwards]' : 'opacity-0 invisible pointer-events-none transition-[opacity,visibility] duration-200'}`}>
            <div className="bg-white">
              {AREAS_ITEMS.map((area) => (
                <div
                  key={area.to}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setOpenMenu(null);
                    navigate(area.to);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenMenu(null);
                      navigate(area.to);
                    }
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 border-b-2 border-black/10 hover:bg-black hover:text-white hover:-translate-x-1 transition-all cursor-pointer last:border-b-0 w-full text-left"
                >
                  <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">{area.icon}</span>
                  <span className="font-bold text-sm uppercase">{area.label}</span>
                </div>
              ))}
            </div>
          </div>
        </li>
        <li className="flex justify-center items-center list-none relative" ref={servicosContainerRef}>
          <button
            type="button"
            onClick={() => setOpenMenu(prev => prev === 'servicos' ? null : 'servicos')}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpenMenu(null);
            }}
            aria-expanded={openMenu === 'servicos'}
            aria-haspopup="true"
            aria-label={openMenu === 'servicos' ? "Fechar menu de serviços" : "Abrir menu de serviços"}
            className="flex justify-center items-center cursor-pointer group bg-transparent border-0 p-0"
          >
            <div className="flex justify-center items-center">
              <p className={`text-black font-black text-base uppercase px-2 py-1 border-[3px] transition-all ${openMenu === 'servicos' ? 'bg-primary-container text-white border-black -translate-x-1 -translate-y-1 shadow-brutalist-1' : 'border-transparent group-hover:bg-primary-container group-hover:text-white group-hover:border-black group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-brutalist-1'}`}>SERVIÇOS</p>
              <span className={`material-symbols-outlined text-black text-lg transition-transform duration-300 ${openMenu === 'servicos' ? 'rotate-180' : ''}`} aria-hidden="true">
                expand_more
              </span>
            </div>
          </button>

          <div className={`absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 min-w-56 w-max bg-white border-[6px] border-black shadow-brutalist-3 overflow-hidden z-50 ${openMenu === 'servicos' ? 'opacity-100 visible pointer-events-auto animate-[fade-down_0.25s_ease_forwards]' : 'opacity-0 invisible pointer-events-none transition-[opacity,visibility] duration-200'}`}>
            {SERVICE_GROUPS.map((group, gi) => (
              <div key={gi} className={`${group.bgColor || "bg-white"} ${gi > 0 ? "border-t-4 border-black" : ""}`}>
                {group.label && (
                  <div className="px-4 pt-2 pb-1">
                    <span className="font-black text-[10px] text-black/50 uppercase tracking-widest">{group.label}</span>
                  </div>
                )}
                {group.items.map((svc) => (
                  <div
                    key={svc.to}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setOpenMenu(null);
                      navigate(svc.to);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenMenu(null);
                        navigate(svc.to);
                      }
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 border-b-2 border-black/10 hover:bg-black hover:text-white hover:-translate-x-1 transition-all cursor-pointer last:border-b-0 w-full text-left"
                  >
                    <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">{svc.icon}</span>
                    <span className="font-bold text-sm uppercase">{svc.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </li>
      </ul>

      <Link to="/contatos" className="brutalist-button bg-primary-container text-white text-base py-2 px-6 no-underline">
        FAÇA SEU PROJETO
      </Link>
    </div>
  );
};

export default DesktopNavBar;
