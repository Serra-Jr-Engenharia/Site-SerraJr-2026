import React, { useState, useRef, useEffect } from "react";
import LogoSiteSerra from "../../../../Assets/Global/LogoSiteSerraJr.svg";
import ArrowHeader from "../../../../Assets/Global/arrow-header.svg";
import { Link } from "react-router-dom";

import {
  HeaderUl,
  HeaderLi,
  HeaderUlContainer,
  HeaderText,
  SubMenuContainer,
  SubMenuImg,
  SubMenuContainerFather,
  SubMenuContainerSon,
  LinkStyle,
  LinkIcon,
  DropdownLabel,
  DropdownDivider,
  HeaderImg,
  ContactButton,
} from "./style.ts";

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
  { label: "Desenvolvimento de Software", to: "/desenvolvimento-de-software", icon: "💻", group: "Computação" },
  { label: "Engenharia e Des. de Produtos", to: "/engenharia-e-desenvolvimento-de-produtos", icon: "📐", group: "Mecânica" },
  { label: "Automação Industrial", to: "/automacao-industrial", icon: "🤖" },
  { label: "Manufatura Mecânica", to: "/manufatura-mecanica", icon: "⚙️" },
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
          rendered.push(<DropdownDivider key={`divider-${idx}`} />);
        }
        rendered.push(<DropdownLabel key={`label-${idx}`}>{svc.group}</DropdownLabel>);
        lastGroup = svc.group;
      }
      rendered.push(
        <LinkStyle key={svc.to} onClick={() => setSubMenu(false)}>
          <LinkIcon>{svc.icon}</LinkIcon>
          <Link to={svc.to}>{svc.label}</Link>
        </LinkStyle>
      );
    });

    return rendered;
  };

  return (
    <>
      <HeaderUlContainer>
        <HeaderUl>
          <Link to="/">
            <HeaderImg src={LogoSiteSerra} alt="Logo Serra Jr" />
          </Link>
        </HeaderUl>

        <HeaderUl>
          <HeaderLi>
            <Link to="/">Home</Link>
          </HeaderLi>
          <HeaderLi>
            <Link to="/SobreNos">Sobre Nós</Link>
          </HeaderLi>
          <HeaderLi>
            <SubMenuContainer
              ref={containerRef}
              onClick={() => setSubMenu((prev) => !prev)}
            >
              <SubMenuContainerFather>
                <HeaderText>Serviços</HeaderText>
                <SubMenuImg $activeStyle={subMenu} src={ArrowHeader} alt="Seta" />
              </SubMenuContainerFather>

              <SubMenuContainerSon $activeStyle={subMenu}>
                {renderItems()}
              </SubMenuContainerSon>
            </SubMenuContainer>
          </HeaderLi>
        </HeaderUl>

        <HeaderUl>
          <HeaderLi>
            <ContactButton to="/contatos">Contato</ContactButton>
          </HeaderLi>
        </HeaderUl>
      </HeaderUlContainer>
    </>
  );
};

export default DesktopNavBar;
