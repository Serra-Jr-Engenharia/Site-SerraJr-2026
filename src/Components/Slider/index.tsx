import { FunctionComponent } from "react";

import InovaFri from "../../Assets/Sliders/inovafri.svg";
import Iprj from "../../Assets/Sliders/iprj.svg";
import Ligajr from "../../Assets/Sliders/ligajr.svg";
import RioJunior from "../../Assets/Sliders/riojunior.png";
import Faperj from "../../Assets/Sliders/faperj.png";

import Marquee from "react-fast-marquee";

interface LogoItem {
  id: string;
  src: string;
  alt: string;
  bgColor: string;
}

const LOGOS: LogoItem[] = [
  { id: "inovafri", src: InovaFri, alt: "InovaFri", bgColor: "bg-tertiary-fixed" },
  { id: "riojunior", src: RioJunior, alt: "Rio Junior", bgColor: "bg-primary-fixed" },
  { id: "iprj", src: Iprj, alt: "IPRJ", bgColor: "bg-secondary-fixed-dim" },
  { id: "ligajr", src: Ligajr, alt: "Liga Jr", bgColor: "bg-error-container" },
  { id: "faperj", src: Faperj, alt: "FAPERJ", bgColor: "bg-white" },
];

const Slider: FunctionComponent = () => {
  return (
    <section aria-label="Empresas que confiam na Serra Jr" className="relative w-full py-24 bg-primary border-y-[6px] border-black overflow-hidden">
      <div className="flex justify-center mb-16">
        <h2 className="bg-secondary-container text-black border-[6px] max-desktop:border-4 border-black px-8 max-desktop:px-5 py-4 max-desktop:py-2.5 text-xl max-desktop:text-base desktop:text-2xl font-black uppercase shadow-brutalist-3 rotate-1">
          Empresas que confiam na Serra Jr
        </h2>
      </div>
      <div className="overflow-hidden w-full py-4" role="region" aria-label="Logos das empresas em rolagem">
        <Marquee autoFill loop={0} speed={50} gradient={false}>
          {LOGOS.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className={`brutalist-card ${logo.bgColor} px-12 py-8 flex items-center gap-4 shadow-brutalist-2 mx-3 shrink-0`}
            >
              <img
                src={logo.src}
                alt={`Logo ${logo.alt}`}
                className="block object-contain max-h-16 w-auto"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Slider;
