import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useExitIntent } from "./useExitIntent";
import { useFocusTrap } from "../../../../hooks/useFocusTrap";

const ExitIntentModal: React.FC = () => {
  const { shouldShow, dismiss } = useExitIntent();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shouldShow) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [shouldShow]);

  useFocusTrap({ active: shouldShow, dialogRef, onClose: dismiss });

  if (!shouldShow) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismiss();
  };

  const handleServicos = () => {
    dismiss();
    setTimeout(() => navigate("/servicos"), 100);
  };

  const handleOrcamento = () => {
    dismiss();
    setTimeout(() => navigate("/contatos"), 100);
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
      onClick={handleOverlayClick}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="brutalist-card bg-white border-6 border-black shadow-brutalist-heavy max-w-2xl w-full p-8 desktop:p-12 relative outline-none animate-[scaleIn_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={dismiss}
          className="absolute top-3 right-3 bg-primary border-4 border-black w-10 h-10 flex items-center justify-center cursor-pointer shadow-brutalist-1 transition-transform hover:translate-y-[-2px] hover:shadow-brutalist-2"
        >
          <span className="material-symbols-outlined text-xl text-white">close</span>
        </button>

        <div className="flex flex-col items-center text-center gap-6">
          <span className="material-symbols-outlined text-6xl text-secondary-container" aria-hidden="true">
            rocket_launch
          </span>

          <h2
            id="exit-modal-title"
            className="text-3xl desktop:text-4xl font-black uppercase text-primary leading-[1.1] tracking-tighter max-w-lg"
          >
            Pronto para transformar sua{" "}
            <span className="bg-secondary-container text-primary font-black px-3 border-4 border-black inline-block -rotate-1 shadow-brutalist-1">
              ideia
            </span>{" "}
            em projeto?
          </h2>

          <p className="text-base desktop:text-lg text-on-surface-variant font-bold max-w-md">
            Nossa equipe de engenharia está pronta para tirar seu projeto do papel.
            Conheça nossos serviços ou peça um orçamento sem compromisso.
          </p>

          <div className="flex flex-col desktop:flex-row gap-4 w-full desktop:w-auto">
            <button
              onClick={handleServicos}
              className="brutalist-button bg-primary text-white px-8 py-4 uppercase font-black text-sm desktop:text-base flex items-center gap-2 justify-center"
            >
              Ver Serviços
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button
              onClick={handleOrcamento}
              className="brutalist-button bg-secondary-container text-primary px-8 py-4 uppercase font-black text-sm desktop:text-base flex items-center gap-2 justify-center"
            >
              Pedir Orçamento
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentModal;