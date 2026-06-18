import React, { useState } from "react";
import LogoSiteSerra from "../../../Assets/Global/LogoSiteSerraJr.svg";

import DesktopNavBar from "../Components/DesktopNavBar";
import MobileNavBar from "../Components/MobileNavBar";
import MenuButton from "../Components/MenuButton";

import { Link } from "react-router-dom";

const Header: React.FC = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <div className="w-full h-[17vh] bg-serra-dark flex justify-center items-center gap-8 box-border max-[1024px]:justify-start">
      <Link to="/">
        <img className="w-48 h-44 ml-12 max-[1100px]:w-36 max-[1100px]:h-32 lg:hidden" src={LogoSiteSerra} alt="Logo Serra Jr" />
      </Link>

      <div
        className="ml-auto mr-6"
        onClick={() => {
          setToggleMenu(!toggleMenu);
        }}
      >
        <MenuButton status={toggleMenu} />
      </div>

      <DesktopNavBar />

      <MobileNavBar status={toggleMenu} toogle={setToggleMenu} />
    </div>
  );
};

export default Header;
