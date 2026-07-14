import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SLIDES } from "./slidesData";

const memberModules = import.meta.glob("../../../../Assets/Membros/banner/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const MEMBER_IMAGES = Object.values(memberModules) as string[];

function randomOrders(count: number): number[][] {
  const pick3 = () => {
    const pool = Array.from({ length: count }, (_, i) => i);
    const result: number[] = [];
    for (let i = 0; i < 3; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      result.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return result;
  };
  return SLIDES.map(() => pick3());
}

const AUTOPLAY_MS = 5000;

const Banner: React.FC = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const slideCount = SLIDES.length;
  const slideImageOrders = useMemo(() => randomOrders(MEMBER_IMAGES.length), []);

  const next = useCallback(
    () => setCurrentSlide((prev) => (prev + 1) % slideCount),
    [slideCount],
  );
  const prev = useCallback(
    () => setCurrentSlide((p) => (p - 1 + slideCount) % slideCount),
    [slideCount],
  );
  const goTo = useCallback((i: number) => setCurrentSlide(i), []);

  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion.current) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(next, AUTOPLAY_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, next]);

  const scrollToPortfolio = () => {
    if (currentSlide === 0) {
      navigate("/computacao#projetos");
    } else {
      const el = document.getElementById("portfolio");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Apresentação dos serviços"
      aria-roledescription="carrossel"
      className="relative w-full min-h-[90vh] border-b-[6px] border-black overflow-hidden bg-primary flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex transition-transform duration-500 ease-in-out w-full relative z-10"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        aria-live="polite"
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className="w-full shrink-0 flex items-center px-margin-mobile min-[1101px]:px-margin-desktop py-14"
          >
            <div className="w-full max-w-360 mx-auto relative z-10">
              <div className="grid grid-cols-1 min-[1101px]:grid-cols-12 gap-8 items-center">
                <div
                  className={`brutalist-card ${slide.cardColor} p-5 min-[1101px]:p-8 min-[1101px]:pr-14 shadow-brutalist-heavy relative min-[1101px]:col-span-7`}
                >
                  <div
                    className={`absolute -top-8 -right-16 max-[1100px]:-top-4 max-[1100px]:-right-2 ${slide.badgeColor} border-[6px] border-black max-[1100px]:border-4 px-4 py-1.5 max-[1100px]:px-2 max-[1100px]:py-1 font-black text-lg max-[1100px]:text-xs rotate-3 z-10 shadow-brutalist-2`}
                  >
                    {slide.badge}
                  </div>

                  <h1 className="text-[36px] min-[1101px]:text-[44px] lg:text-[52px] font-black text-black mb-5 uppercase leading-[0.9] tracking-tighter">
                    {slide.titleParts.before}{" "}
                    <span className="bg-primary-container text-white px-3 border-[6px] border-black inline-block -rotate-2 my-1 shadow-brutalist-2">
                      {slide.titleParts.highlight}
                    </span>{" "}
                    {slide.titleParts.after}
                  </h1>

                  <p className="text-lg min-[1101px]:text-xl font-bold text-black mb-6 max-w-full border-l-8 border-secondary-container pl-6 bg-white py-1.5">
                    {slide.subtitle}
                  </p>

                  <div className="grid grid-cols-1 min-[1101px]:grid-cols-2 gap-4 mb-6">
                    {slide.cards.map((card, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-3 p-2.5 border-4 border-black ${slide.cardColors[i]} shadow-brutalist-1 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all`}
                      >
                        <span className="material-symbols-outlined text-black text-2xl" aria-hidden="true">
                          {card.icon}
                        </span>
                        <span className="font-bold text-sm min-[1101px]:text-base uppercase tracking-tight text-black">
                          {card.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col min-[1101px]:flex-row gap-4">
                    <Link
                      to="/contatos"
                      className="brutalist-button bg-primary-container text-white text-base min-[1101px]:text-lg py-3 px-7 uppercase w-full min-[1101px]:w-auto text-center"
                    >
                      Iniciar Projeto
                    </Link>
                    <button
                      onClick={scrollToPortfolio}
                      className="brutalist-button bg-secondary-container text-white text-base min-[1101px]:text-lg py-3 px-7 uppercase w-full min-[1101px]:w-auto cursor-pointer"
                    >
                      Portfólio
                    </button>
                  </div>
                </div>

                <div className="relative min-[1101px]:col-span-5 flex items-center justify-center py-12 min-h-130">
                  <div className="brutalist-card bg-tertiary-fixed p-2.5 shadow-brutalist-2 -rotate-12 z-30 absolute left-[-12%] top-2 w-[78%]">
                    <img
                      src={MEMBER_IMAGES[slideImageOrders[idx][0]]}
                      alt={`Membro da Serra Jr. Engenharia — área de ${slide.badge.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block border-4 border-black object-cover aspect-3/4"
                    />
                  </div>
                  <div className="brutalist-card bg-secondary-fixed-dim p-2.5 shadow-brutalist-3 z-40 relative w-[42%]">
                    <img
                      src={MEMBER_IMAGES[slideImageOrders[idx][1]]}
                      alt={`Membro da Serra Jr. Engenharia — área de ${slide.badge.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block border-4 border-black object-cover aspect-3/4"
                    />
                  </div>
                  <div className="brutalist-card bg-primary-fixed p-2.5 shadow-brutalist-2 rotate-12 z-30 absolute right-[-12%] bottom-2 w-[78%]">
                    <img
                      src={MEMBER_IMAGES[slideImageOrders[idx][2]]}
                      alt={`Membro da Serra Jr. Engenharia — área de ${slide.badge.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block border-4 border-black object-cover aspect-3/4"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prev}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 -translate-y-1/2 brutalist-button bg-white p-1.5 shadow-brutalist-1 z-20 flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-xl text-black" aria-hidden="true">
          chevron_left
        </span>
      </button>
      <button
        onClick={next}
        aria-label="Próximo slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 brutalist-button bg-white p-1.5 shadow-brutalist-1 z-20 flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-xl text-black" aria-hidden="true">
          chevron_right
        </span>
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Ir para slide ${i + 1}`}
            aria-current={i === currentSlide}
            className={`w-3 h-3 border-2 border-black cursor-pointer transition-all ${i === currentSlide ? "bg-black" : "bg-white hover:bg-tertiary-fixed"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
