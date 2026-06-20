import React, { useState } from "react";
import DesktopNavBar from "../Components/DesktopNavBar";
import MobileNavBar from "../Components/MobileNavBar";
import MenuButton from "../Components/MenuButton";

const Header: React.FC = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <nav className="bg-white sticky top-0 w-full z-50 border-b-[6px] border-black shadow-brutalist-2 flex justify-between items-center h-28 px-margin-mobile min-[1101px]:px-margin-desktop max-w-full mx-auto">
      <DesktopNavBar />
      <div
        className="ml-auto"
        onClick={() => {
          setToggleMenu(!toggleMenu);
        }}
      >
        <MenuButton status={toggleMenu} />
      </div>
      <MobileNavBar status={toggleMenu} toogle={setToggleMenu} />
    </nav>
  );
};

export default Header;
