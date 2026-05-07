import { FunctionComponent } from "react";
import { SliderContainer } from "./style";

import InovaFri from "../../Assets/Sliders/inovafri.svg";
import Iprj from "../../Assets/Sliders/iprj.svg";
import Ligajr from "../../Assets/Sliders/ligajr.svg";
import RioJunior from "../../Assets/Sliders/riojunior.png";

import Marquee from "react-fast-marquee";

interface LogoItem {
  id: string;
  src: string;
  alt: string;
  width: number;
}

// Array de logos - fácil de adicionar novos!
const LOGOS: LogoItem[] = [
  { id: "inovafri", src: InovaFri, alt: "InovaFri", width: 160 },
  { id: "riojunior", src: RioJunior, alt: "Rio Junior", width: 160 },
  { id: "iprj", src: Iprj, alt: "IPRJ", width: 160 },
  { id: "ligajr", src: Ligajr, alt: "Liga Jr", width: 140 },
];

const Slider: FunctionComponent = () => {
  return (
    <Marquee autoFill loop={0} speed={50} gradient={false}>
      {LOGOS.map((logo, index) => (
        <SliderContainer key={`${logo.id}-${index}`}>
          <img src={logo.src} alt={logo.alt} width={logo.width} height={"auto"} />
        </SliderContainer>
      ))}
    </Marquee>
  );
};

export default Slider;
