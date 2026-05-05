import React, { useState } from "react";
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
  HeaderImg,
  ContactButton,
} from "./style.ts";

const DesktopNavBar: React.FC = () => {
  const [subMenu, setSubMenu] = useState(false);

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
            <SubMenuContainer onClick={() => setSubMenu(!subMenu)}>
              <SubMenuContainerFather>
                <HeaderText>Serviços</HeaderText>
                <SubMenuImg
                  activeStyle={subMenu}
                  src={ArrowHeader}
                  alt="Seta"
                />
              </SubMenuContainerFather>
              <SubMenuContainerSon activeStyle={subMenu}>
                <LinkStyle>
                  <Link to="/computacao">Computação</Link>
                </LinkStyle>
                <LinkStyle>
                  <Link to="/mecanica">Mecânica</Link>
                </LinkStyle>
                <LinkStyle>
                  <Link to="/serraLab">Serra Lab</Link>
                </LinkStyle>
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
