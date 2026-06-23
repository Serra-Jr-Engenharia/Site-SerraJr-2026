import React, { useState, useEffect } from "react";
import DesktopNavBar from "../Components/DesktopNavBar";
import MobileNavBar from "../Components/MobileNavBar";
import MenuButton from "../Components/MenuButton";

const Header: React.FC = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Navegação principal"
      className={`sticky top-0 w-full z-50 border-b-[6px] border-black flex justify-between items-center h-[90px] px-margin-mobile min-[1101px]:px-margin-desktop max-w-full mx-auto transition-[background-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-brutalist-1"
          : "bg-white shadow-brutalist-2"
      }`}
    >
      <DesktopNavBar />
      <button
        className="ml-auto bg-transparent border-0 p-0 cursor-pointer max-[1100px]:block hidden"
        onClick={() => {
          setToggleMenu(!toggleMenu);
        }}
        aria-label={toggleMenu ? "Fechar menu" : "Abrir menu"}
        aria-expanded={toggleMenu}
        aria-controls="mobile-nav"
      >
        <MenuButton status={toggleMenu} />
      </button>
      <MobileNavBar status={toggleMenu} toogle={setToggleMenu} />
    </nav>
  );
};

export default Header;
