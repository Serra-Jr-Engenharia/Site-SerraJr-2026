import setahorizontal from "../../Assets/Computacao/SetaDiagonal.svg"
import setasb from "../../Assets/Computacao/SetaSaibaMais.png"

const styleOptions = {
  optionB: {
      gradientColor: "linear-gradient(to bottom, #FFBD9D, #BD3F01)",
      backgroundColor: "#BD3F01"
  },
  optionA: {
      gradientColor: "linear-gradient(to bottom, #04ADD7, #000D1A)",
      backgroundColor: "#000D1A"
  }
};

interface MemberInfo {
  name: string;
  link: string;
}

interface CardProps {
  title: string;
  img?: string;
  description?: string;
  link: string;
  info?: string;
  isExpanded: boolean;
  onClick: () => void;
  onSaibaMais: () => void;
  members: MemberInfo[];
  gradientColor?: string;
  backgroundColor?: string;
  styleChoice?: keyof typeof styleOptions;
  showTopRightImage?: boolean;
  siteImage?: string;
}

const CardP: React.FC<CardProps> = ({ title, img, description, link, isExpanded, onClick, onSaibaMais, styleChoice = "optionA", showTopRightImage }) => {
  const selectedStyle = styleOptions[styleChoice];

  return (
    <div
      className={`relative text-white shadow-md cursor-pointer transition-all duration-300 flex flex-col items-center overflow-hidden font-semibold
        h-[350px] min-[2560px]:max-[3839px]:h-[490px] min-[3840px]:h-[620px]
        ${isExpanded
          ?           'rounded-2xl justify-center w-[230px] min-[2560px]:max-[3839px]:w-[290px] min-[3840px]:w-[400px] min-[3840px]:rounded-[30px]'
          : 'rounded-xl justify-end w-[100px] min-[2560px]:max-[3839px]:w-[160px] min-[3840px]:w-[220px] min-[3840px]:rounded-[25px]'}`}
      style={{ background: isExpanded ? selectedStyle.backgroundColor : selectedStyle.gradientColor }}
      onClick={onClick}
    >
      {img && (
        <img
          src={img}
          alt={title}
          className={`w-auto max-w-[85%] object-contain mt-[10%] mb-4
            h-[150px] min-[2560px]:max-[3839px]:h-[160px] min-[3840px]:h-[220px]
            ${isExpanded ? 'block' : 'hidden'}`}
        />
      )}
      <p
        className={`uppercase text-center opacity-100 leading-[1.3] m-0 transition-[font-size,margin-top] duration-500
          text-[1.1rem] min-[2560px]:max-[3839px]:text-[1.5rem] min-[2560px]:max-[3839px]:mt-[5%] min-[3840px]:text-[2rem] min-[3840px]:mt-[5%]`}
        style={{
          writingMode: isExpanded ? "horizontal-tb" : "vertical-rl",
          paddingTop: isExpanded ? "0" : "20px",
          transform: `rotate(${isExpanded ? "0deg" : "180deg"})`,
        }}
      >
        {title}
      </p>
      {isExpanded && (
        <>
          <p className="text-[1rem] text-center mx-auto block w-[90%] min-[3840px]:text-[1.5rem]">{description}</p>
          <button
            className="mt-auto px-4 py-2.5 border-none rounded-[20px] bg-white text-black w-[70%] cursor-pointer font-bold flex justify-between items-center text-xs min-[2560px]:max-[3839px]:text-[1.3rem] min-[3840px]:text-[1.6rem]"
            style={{ marginBottom: "15%" }}
            onClick={(e) => { e.stopPropagation(); onSaibaMais(); }}
          >
            Saiba Mais <img src={setasb} className="w-[20%]" alt="" />
          </button>
          {showTopRightImage && (
            <img
              src={setahorizontal}
              alt="Abrir Link"
              className="absolute top-2.5 right-2.5 w-8 h-8 cursor-pointer transition-transform duration-200 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                window.open(link, "_blank");
              }}
            />
          )}
        </>
      )}
    </div>
  );
};

export default CardP;
