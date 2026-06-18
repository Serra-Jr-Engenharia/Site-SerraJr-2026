import React, { useState, useRef, useEffect } from "react";
import LogoSiteSerra from "../../../../Assets/Global/LogoSiteSerraJr.svg";
import ArrowHeader from "../../../../Assets/Global/arrow-header.svg";
import { Link } from "react-router-dom";

// ─────────────────────────────────────────────────────────────────────────────
// Para adicionar novos serviços ao dropdown, basta inserir um objeto aqui:
// { label: "Nome do Serviço", to: "/rota", icon: "🔧", group?: "Grupo" }
//
// O campo "group" é opcional — quando definido, um label de seção e divisor
// serão renderizados automaticamente antes do primeiro item daquele grupo.
// ─────────────────────────────────────────────────────────────────────────────
interface ServiceItem {
  label: string;
  to: string;
  icon: string;
  group?: string;
}

const SERVICES: ServiceItem[] = [
  { label: "Computação", to: "/computacao", icon: "💻", group: "Engenharia" },
  { label: "Mecânica", to: "/mecanica", icon: "⚙️" },
  { label: "Serra Lab", to: "/serraLab", icon: "🔬" },
];

const DesktopNavBar: React.FC = () => {
  const [subMenu, setSubMenu] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSubMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Renderiza grupos e divisores automaticamente
  const renderItems = () => {
    const rendered: React.ReactNode[] = [];
    let lastGroup: string | undefined = undefined;

    SERVICES.forEach((svc, idx) => {
      if (svc.group && svc.group !== lastGroup) {
        if (lastGroup !== undefined) {
          rendered.push(<div key={`divider-${idx}`} className="h-px bg-[rgba(255,255,255,0.06)] my-1.5 mx-3.5" />);
        }
        rendered.push(<span key={`label-${idx}`} className="block px-5 pt-2.5 pb-1 text-[0.65rem] font-bold tracking-[1.5px] uppercase text-serra-cyan/70">{svc.group}</span>);
        lastGroup = svc.group;
      }
      rendered.push(
        <div key={svc.to} onClick={() => setSubMenu(false)} className="flex items-center gap-3 px-5 py-2.5 w-full box-border relative before:content-[''] before:absolute before:left-0 before:top-[12%] before:h-[76%] before:w-[3px] before:rounded-r-[3px] before:bg-gradient-to-b before:from-serra-cyan before:to-serra-orange before:opacity-0 before:transition-opacity duration-200 hover:bg-[rgba(4,173,215,0.08)] hover:before:opacity-100 group/link">
          <span className="text-base leading-none w-5 text-center shrink-0 opacity-80">{svc.icon}</span>
          <Link to={svc.to} className="no-underline text-white/85 text-[0.95rem] font-medium tracking-[0.2px] transition-colors duration-200 flex-1 group-hover/link:text-serra-cyan">{svc.label}</Link>
        </div>
      );
    });

    return rendered;
  };

  return (
    <>
      <div className="flex items-center justify-between flex-1 px-8 w-full box-border max-[1023px]:hidden min-[1024px]:max-[1279px]:px-4 min-[1024px]:max-[1279px]:gap-4">
        <ul className="flex items-center justify-center list-none">
          <Link to="/">
            <img className="w-48 h-44 max-[1100px]:w-36 max-[1100px]:h-32" src={LogoSiteSerra} alt="Logo Serra Jr" />
          </Link>
        </ul>

        <ul className="flex items-center justify-center list-none">
          <li className="flex justify-center items-center text-lg ml-8 no-underline list-none min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
            <Link to="/" className="no-underline text-white list-none font-medium transition-colors duration-200 hover:text-serra-cyan min-[2560px]:text-[2.3rem] min-[3840px]:text-[3.3rem]">Home</Link>
          </li>
          <li className="flex justify-center items-center text-lg ml-8 no-underline list-none min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
            <Link to="/SobreNos" className="no-underline text-white list-none font-medium transition-colors duration-200 hover:text-serra-cyan min-[2560px]:text-[2.3rem] min-[3840px]:text-[3.3rem]">Sobre Nós</Link>
          </li>
          <li className="flex justify-center items-center text-lg ml-8 no-underline list-none min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
            <div
              ref={containerRef}
              onClick={() => setSubMenu((prev) => !prev)}
              className="flex justify-center items-center flex-col overflow-visible cursor-pointer relative group"
            >
              <div className="flex justify-center items-center">
                <p className="text-white text-lg font-medium transition-colors duration-200 group-hover:text-serra-cyan min-[2560px]:text-[2.3rem] min-[3840px]:text-[3.3rem]">Serviços</p>
                <img
                  src={ArrowHeader}
                  alt="Seta"
                  className={`mt-2.5 ml-1.5 w-3.5 transition-transform duration-300 ease-out brightness-0 invert ${subMenu ? 'rotate-180 [filter:brightness(0)_saturate(100%)_invert(57%)_sepia(93%)_saturate(379%)_hue-rotate(159deg)_brightness(97%)_contrast(99%)]' : ''}`}
                />
              </div>

              <div className={`absolute top-[calc(100%+18px)] left-1/2 -translate-x-1/2 min-w-56 w-max bg-[rgba(4,2,28,0.97)] backdrop-blur-md border border-[rgba(4,173,215,0.18)] rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.55),0_0_0_1px_rgba(4,173,215,0.06)] overflow-hidden before:content-[''] before:block before:h-[3px] before:bg-gradient-to-r before:from-serra-cyan before:to-serra-orange pt-2 pb-3 z-50 min-[2560px]:min-w-64 ${subMenu ? 'opacity-100 visible pointer-events-auto animate-[fade-down_0.25s_ease_forwards]' : 'opacity-0 invisible pointer-events-none transition-[opacity,visibility] duration-200'}`}>
                {renderItems()}
              </div>
            </div>
          </li>
        </ul>

        <ul className="flex items-center justify-center list-none">
          <li className="flex justify-center items-center text-[1.4rem] ml-8 no-underline list-none min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
            <Link to="/contatos" className="bg-gradient-to-br from-[#FF6600] to-[#ff9651ff] text-white! px-7 py-1.5 rounded-lg no-underline font-semibold text-lg tracking-[0.3px] transition-all duration-200 shadow-[0_2px_12px_rgba(4,173,215,0.3)] hover:opacity-90 hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(4,173,215,0.45)]">Contato</Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default DesktopNavBar;
