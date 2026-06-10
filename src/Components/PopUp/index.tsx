import React, { useEffect, useRef, useState } from "react";
import background from "../../Assets/background-popup.jpg";
import linkedin from "../../Assets/Linkedin.svg";
import setaEsquerda from "../../Assets/esq.svg";
import setaDireita from "../../Assets/dir.svg";

interface MemberInfo {
  name: string;
  link: string;
}

interface PopupProps {
  title: string;
  img: string;
  info: string;
  members: MemberInfo[];
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  siteImage?: string;
}

const Popup: React.FC<PopupProps> = ({ onClose, title, img, info, members, siteImage, onPrev, onNext }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setFullscreen(false);
  }, [title]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    contentRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const handleOverlayClick: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      onClick={handleOverlayClick}
    >
      <div
        ref={contentRef}
        tabIndex={-1}
        className="popup-content-veil relative bg-white rounded-xl w-full max-w-4xl max-h-[90vh] bg-cover bg-center bg-no-repeat flex flex-col overflow-hidden outline-none z-50 min-[2560px]:max-[3839px]:rounded-2xl min-[3840px]:rounded-[18px] min-[3840px]:max-w-[1100px]"
        style={{ backgroundImage: `url(${background})` }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute top-2 right-2.5 z-[2] bg-none border-none cursor-pointer leading-none min-[2560px]:text-[34px]"
          style={{ fontSize: 28, color: "#1f2a37" }}
        >
          ×
        </button>

        {onPrev && (
          <button
            type="button"
            aria-label="Projeto anterior"
            onClick={onPrev}
            className="absolute top-[90px] -translate-y-1/2 left-2.5 z-[3] bg-white/88 border-none rounded-full w-[38px] h-[38px] flex items-center justify-center cursor-pointer shadow-md transition-[background,transform] duration-200 hover:bg-white hover:scale-110"
          >
            <img src={setaEsquerda} alt="" className="w-4 h-4" />
          </button>
        )}
        {onNext && (
          <button
            type="button"
            aria-label="Próximo projeto"
            onClick={onNext}
            className="absolute top-[90px] -translate-y-1/2 right-2.5 z-[3] bg-white/88 border-none rounded-full w-[38px] h-[38px] flex items-center justify-center cursor-pointer shadow-md transition-[background,transform] duration-200 hover:bg-white hover:scale-110"
          >
            <img src={setaDireita} alt="" className="w-4 h-4" />
          </button>
        )}

        {img && (
          <img
            src={img}
            alt={title}
            className="relative z-[1] self-center mt-6 h-auto object-contain"
            style={{ width: "clamp(96px, 18vw, 160px)" }}
          />
        )}
        <h2
          id="popup-title"
          className="relative z-[1] mt-2 mb-3 px-6 text-center text-serra-dark min-[2560px]:max-[3839px]:text-4xl min-[3840px]:text-[2.75rem]"
          style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)" }}
        >
          {title}
        </h2>

        <div className="popup-content-inner relative z-[1] flex flex-col gap-4 px-6 pb-4 mb-2 flex-1 overflow-auto max-[500px]:px-4 max-[500px]:pb-3">
          {info && (
            <div className="relative z-[1] bg-serra-dark text-white rounded-xl p-4 min-[2560px]:max-[3839px]:rounded-xl min-[2560px]:max-[3839px]:p-5 min-[3840px]:rounded-[14px] min-[3840px]:p-6">
              <p className="m-0 leading-relaxed min-[2560px]:max-[3839px]:text-lg min-[3840px]:text-[1.35rem]" style={{ fontSize: "clamp(0.9rem, 1.6vw, 1rem)" }}>
                {info}
              </p>
            </div>
          )}

          {members?.length > 0 && (
            <section className="relative z-[1]">
              <h3
                className="my-2 mx-0 text-serra-dark font-bold min-[2560px]:max-[3839px]:text-2xl min-[3840px]:text-[2rem]"
                style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)" }}
              >
                Membros Envolvidos
              </h3>
              <ul className="grid grid-cols-2 min-[500px]:grid-cols-3 min-[820px]:grid-cols-4 gap-2 list-none p-0 m-0">
                {members.map((member, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 bg-gray-100 rounded-lg px-2.5 py-2 text-gray-800 min-[2560px]:max-[3839px]:text-lg min-[2560px]:max-[3839px]:px-3 min-[2560px]:max-[3839px]:py-2.5 min-[3840px]:text-[1.35rem] min-[3840px]:px-3.5 min-[3840px]:py-3"
                    style={{ fontSize: "clamp(0.85rem, 1.6vw, 1rem)" }}
                  >
                    {member.link ? (
                      <a href={member.link} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${member.name}`} className="flex items-center gap-2 w-full text-inherit no-underline">
                        <img src={linkedin} alt="" className="w-4 h-4 flex-none" />
                        {member.name}
                      </a>
                    ) : (
                      <>
                        <img src={linkedin} alt="" className="w-[18px] h-[18px] flex-none" style={{ opacity: 0.3 }} />
                        {member.name}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {siteImage && (
          <div className="sticky bottom-0 z-[2] flex justify-center gap-3 px-4 pb-4 pt-3 bg-white/90 backdrop-saturate-[1.8] backdrop-blur-[6px]">
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="relative z-[1] self-center bg-transparent text-serra-dark font-semibold border-2 border-serra-dark rounded-full px-7 py-2.5 cursor-pointer transition-all duration-200 hover:bg-serra-dark hover:text-white min-[2560px]:max-[3839px]:text-lg min-[2560px]:max-[3839px]:px-8 min-[2560px]:max-[3839px]:py-3 min-[3840px]:text-[1.35rem] min-[3840px]:px-9 min-[3840px]:py-3.5"
              style={{ fontSize: "1rem" }}
            >
              Visualizar projeto
            </button>
          </div>
        )}
      </div>

      {fullscreen && siteImage && (
        <div className="fixed inset-0 z-[1100] bg-black/92 flex items-center justify-center p-6 cursor-zoom-out" onClick={() => setFullscreen(false)}>
          <button
            type="button"
            aria-label="Fechar preview"
            onClick={() => setFullscreen(false)}
            className="fixed top-4 right-5 z-[1101] bg-none border-none cursor-pointer leading-none text-white opacity-80 hover:opacity-100"
            style={{ fontSize: 40 }}
          >
            ×
          </button>
          <img src={siteImage} alt="Preview do site" className="max-w-full max-h-full object-contain rounded-lg cursor-default" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default Popup;
