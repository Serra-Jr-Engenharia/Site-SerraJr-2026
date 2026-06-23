import React, { useEffect } from "react";

interface ImageModalProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ src, alt, isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative bg-white border-[6px] border-black shadow-brutalist-heavy p-3 max-w-[90vw] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute -top-6 -right-6 bg-secondary-container text-white border-4 border-black shadow-brutalist-1 w-12 h-12 flex items-center justify-center hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <img
          src={src}
          alt={alt}
          className="block max-w-[85vw] max-h-[80vh] object-contain border-4 border-black"
        />
      </div>
    </div>
  );
};

export default ImageModal;
