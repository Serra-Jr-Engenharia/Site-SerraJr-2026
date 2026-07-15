import React from "react";

interface MemberInfo {
  name: string;
  link: string;
}

interface CardPBrutalistProps {
  title: string;
  img?: string;
  description?: string;
  link: string;
  info?: string;
  isExpanded: boolean;
  onClick: () => void;
  onSaibaMais: () => void;
  members?: MemberInfo[];
  showTopRightImage?: boolean;
  siteImage?: string;
}

const CardPBrutalist: React.FC<CardPBrutalistProps> = ({
  title,
  img,
  description,
  link,
  isExpanded,
  onClick,
  onSaibaMais,
  showTopRightImage,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      className={`relative cursor-pointer transition-all duration-300 flex flex-col items-center overflow-hidden font-black border-6 border-black shadow-brutalist-2
        ${isExpanded
          ? "w-[230px] h-[350px] bg-background justify-center"
          : "w-[100px] h-[350px] bg-primary justify-end"
        }`}
      onClick={onClick}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {img && (
        <img
          src={img}
          alt={title}
          className={`w-auto max-w-[85%] object-contain mb-4
            h-[120px]
            ${isExpanded ? "block" : "hidden"}`}
        />
      )}
      <p
        className={`uppercase text-center opacity-100 leading-[1.3] m-0 transition-all duration-500 text-[1.1rem]
          ${isExpanded ? "text-black" : "text-white"}`}
        style={{
          writingMode: isExpanded ? "horizontal-tb" : "vertical-rl",
          paddingTop: isExpanded ? "0" : "20px",
          transform: isExpanded ? "rotate(0deg)" : "rotate(180deg)",
        }}
      >
        {title}
      </p>
      {isExpanded && (
        <>
          {description && (
            <p className="text-[0.85rem] text-center mx-auto block w-[90%] text-on-surface-variant">
              {description}
            </p>
          )}
          <button
            className="brutalist-button bg-white text-black px-4 py-2.5 w-[70%] text-xs flex justify-between items-center"
            onClick={(e) => {
              e.stopPropagation();
              onSaibaMais();
            }}
          >
            Saiba Mais
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          {showTopRightImage && link && (
            <button
              type="button"
              className="material-symbols-outlined absolute top-2.5 right-2.5 w-8 h-8 cursor-pointer transition-transform duration-200 hover:scale-110 text-black bg-transparent border-none p-0"
              onClick={(e) => {
                e.stopPropagation();
                window.open(link, "_blank");
              }}
              aria-label="Abrir link do projeto"
            >
              open_in_new
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default CardPBrutalist;
