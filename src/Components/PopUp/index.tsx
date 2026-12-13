import React, { useEffect, useRef, useState } from "react";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import linkedin from "../../Assets/Global/linkedin-orange.svg";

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

const Popup: React.FC<PopupProps> = ({
  onClose,
  title,
  img,
  info,
  members,
  siteImage,
  onPrev,
  onNext,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setFullscreen(false);
  }, [title]);

  useFocusTrap({ active: true, dialogRef: contentRef, onClose });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onPrev, onNext]);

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
        className="relative bg-background border-6 border-black shadow-brutalist-heavy w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute top-3 right-3 z-2 bg-secondary-container text-primary border-4 border-black w-10 h-10 flex items-center justify-center cursor-pointer shadow-brutalist-1 transition-transform hover:-translate-y-0.5 hover:shadow-brutalist-2"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {onPrev && (
          <button
            type="button"
            aria-label="Projeto anterior"
            onClick={onPrev}
            className="absolute top-22.5 left-3 z-3 bg-background border-4 border-black w-10 h-10 flex items-center justify-center cursor-pointer shadow-brutalist-1 transition-transform hover:-translate-y-0.5 hover:shadow-brutalist-2"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
        )}
        {onNext && (
          <button
            type="button"
            aria-label="Próximo projeto"
            onClick={onNext}
            className="absolute top-22.5 right-3 z-3 bg-background border-4 border-black w-10 h-10 flex items-center justify-center cursor-pointer shadow-brutalist-1 transition-transform hover:-translate-y-0.5 hover:shadow-brutalist-2"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        )}

        {img && (
          <img
            src={img}
            alt={title}
            className="relative z-1 self-center mt-6 h-auto object-contain"
            style={{ width: "clamp(96px, 18vw, 160px)" }}
          />
        )}
        <h2
          id="popup-title"
          className="relative z-1 mt-2 mb-3 px-6 text-center font-black text-black uppercase tracking-tighter"
          style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)" }}
        >
          {title}
        </h2>

        <div
          aria-live="polite"
          className="flex flex-col gap-4 px-6 pb-4 mb-2 flex-1 overflow-auto max-[500px]:px-4 max-[500px]:pb-3"
        >
          {info && (
            <div className="relative z-1 bg-surface-variant border-4 border-black border-l-8 border-l-secondary-container p-4">
              <p
                className="m-0 leading-relaxed text-primary font-medium"
                style={{ fontSize: "clamp(0.9rem, 1.6vw, 1rem)" }}
              >
                {info}
              </p>
            </div>
          )}

          {members?.length > 0 && (
            <section className="relative z-1">
              <h3 className="my-2 mx-0 text-black font-black uppercase text-lg">
                Membros Envolvidos
              </h3>
              <ul className="grid grid-cols-2 min-[500px]:grid-cols-3 min-[820px]:grid-cols-4 gap-2 list-none p-0 m-0">
                {members.map((member, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 bg-surface-variant border-2 border-black px-2.5 py-2 text-black"
                    style={{ fontSize: "clamp(0.85rem, 1.6vw, 1rem)" }}
                  >
                    {member.link ? (
                      <a
                        href={member.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`LinkedIn de ${member.name}`}
                        className="flex items-center gap-2 w-full text-inherit no-underline"
                      >
                        <img
                          src={linkedin}
                          alt=""
                          className="w-4 h-4 flex-none"
                        />
                        {member.name}
                      </a>
                    ) : (
                      <>
                        <img
                          src={linkedin}
                          alt=""
                          className="w-4.5 h-4.5 flex-none"
                          style={{ opacity: 0.3 }}
                        />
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
          <div className="sticky bottom-0 z-2 flex justify-center gap-3 px-4 pb-4 pt-3 bg-background border-t-6 border-black">
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="brutalist-button bg-secondary-container text-primary px-7 py-2.5 font-black uppercase text-sm"
            >
              Visualizar projeto
            </button>
          </div>
        )}
      </div>

      {fullscreen && siteImage && (
        <div
          className="fixed inset-0 z-1100 bg-black/92 flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setFullscreen(false)}
        >
          <button
            type="button"
            aria-label="Fechar preview"
            onClick={() => setFullscreen(false)}
            className="fixed top-4 right-5 z-1101 bg-secondary-container border-4 border-black w-12 h-12 flex items-center justify-center cursor-pointer text-black"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
          <img
            src={siteImage}
            alt="Preview do site"
            className="max-w-full max-h-full object-contain border-6 border-black"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default Popup;
