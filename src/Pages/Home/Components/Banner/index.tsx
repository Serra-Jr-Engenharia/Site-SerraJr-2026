import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { SLIDES, CARD_COLORS } from "./slidesData";

const AUTOPLAY_MS = 5000;

const Banner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const slideCount = SLIDES.length;

  const next = useCallback(
    () => setCurrentSlide((prev) => (prev + 1) % slideCount),
    [slideCount]
  );
  const prev = useCallback(
    () => setCurrentSlide((p) => (p - 1 + slideCount) % slideCount),
    [slideCount]
  );
  const goTo = useCallback((i: number) => setCurrentSlide(i), []);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(next, AUTOPLAY_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, next]);

  const scrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full min-h-[90vh] border-b-[6px] border-black overflow-hidden dot-grid-bg flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex transition-transform duration-500 ease-in-out w-full" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {SLIDES.map((slide, idx) => (
          <div key={idx} className="w-full flex-shrink-0 flex items-center px-margin-mobile min-[1101px]:px-margin-desktop py-20">
            <div className="w-full max-w-[1440px] mx-auto relative z-10">
              <div className="grid grid-cols-1 min-[1101px]:grid-cols-12 gap-12 items-center">
                <div className="brutalist-card bg-white p-8 min-[1101px]:p-14 shadow-brutalist-heavy relative min-[1101px]:col-span-8">
                  <div className={`absolute -top-6 -right-6 ${slide.badgeColor} border-[6px] border-black px-6 py-3 font-black text-2xl rotate-3 z-10 shadow-brutalist-2`}>
                    {slide.badge}
                  </div>

                  <h1 className="text-5xl min-[1101px]:text-6xl lg:text-[72px] font-black text-black mb-8 uppercase leading-[0.9] tracking-tighter">
                    {slide.titleParts.before}{" "}
                    <span className="bg-primary-container text-white px-4 border-[6px] border-black inline-block -rotate-2 my-2 shadow-brutalist-2">
                      {slide.titleParts.highlight}
                    </span>{" "}
                    {slide.titleParts.after}
                  </h1>

                  <p className="text-xl min-[1101px]:text-2xl font-bold text-black mb-10 max-w-full border-l-[8px] border-secondary-container pl-6 bg-white py-2">
                    {slide.subtitle}
                  </p>

                  <div className="grid grid-cols-1 min-[1101px]:grid-cols-2 gap-6 mb-10">
                    {slide.cards.map((card, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-4 p-4 border-[4px] border-black ${CARD_COLORS[i]} shadow-brutalist-1 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all`}
                      >
                        <span className="material-symbols-outlined text-black text-3xl">{card.icon}</span>
                        <span className="font-bold text-lg uppercase tracking-tight text-black">{card.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col min-[1101px]:flex-row gap-6">
                    <Link to="/contatos" className="brutalist-button bg-primary-container text-white text-xl min-[1101px]:text-2xl py-5 px-10 uppercase w-full min-[1101px]:w-auto text-center">
                      Iniciar Projeto
                    </Link>
                    <button
                      onClick={scrollToPortfolio}
                      className="brutalist-button bg-secondary-container text-white text-xl min-[1101px]:text-2xl py-5 px-10 uppercase w-full min-[1101px]:w-auto"
                    >
                      Portfólio
                    </button>
                  </div>
                </div>

                <div className="brutalist-card bg-white p-4 shadow-brutalist-heavy relative min-[1101px]:col-span-4 -rotate-2">
                  <img
                    src={slide.memberImage}
                    alt={`Membro Serra Jr - ${slide.badge}`}
                    className="w-full h-auto block border-[4px] border-black object-cover aspect-[3/4]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prev}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 -translate-y-1/2 brutalist-button bg-white p-2 shadow-brutalist-1 z-20 flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-2xl text-black">chevron_left</span>
      </button>
      <button
        onClick={next}
        aria-label="Próximo slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 brutalist-button bg-white p-2 shadow-brutalist-1 z-20 flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-2xl text-black">chevron_right</span>
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={`w-4 h-4 border-[2px] border-black cursor-pointer transition-all ${i === currentSlide ? "bg-black" : "bg-white hover:bg-tertiary-fixed"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
