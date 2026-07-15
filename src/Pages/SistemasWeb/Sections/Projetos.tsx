import React, { useState, useEffect } from "react";
import CardPBrutalist from "../../../Components/CardPBrutalist";
import Popup from "../../../Components/PopUp";
import { computacaoProjects } from "../../../data/projects";

const projectsData = computacaoProjects.filter(
  (project) => project.title === "Projeto Friburguense",
);

const Projetos: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(0);
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [showPopup, setShowPopup] = useState(false);
  const hasMultipleProjects = projectsData.length > 1;

  const handleCardClick = (index: number) => {
    setExpandedCard(index === expandedCard ? null : index);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % projectsData.length);
    setExpandedCard((prev) =>
      prev === null ? 0 : (prev + 1) % projectsData.length,
    );
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? projectsData.length - 1 : prev - 1));
    setExpandedCard((prev) =>
      prev === null ? 0 : prev === 0 ? projectsData.length - 1 : prev - 1,
    );
  };

  const handlePopupPrev = () =>
    setExpandedCard((prev) =>
      prev === null
        ? 0
        : (prev - 1 + projectsData.length) % projectsData.length,
    );

  const handlePopupNext = () =>
    setExpandedCard((prev) =>
      prev === null ? 0 : (prev + 1) % projectsData.length,
    );

  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width <= 500) setItemsPerPage(1);
      else if (width <= 770) setItemsPerPage(2);
      else if (width <= 820) setItemsPerPage(3);
      else if (width <= 1030) setItemsPerPage(4);
      else setItemsPerPage(6);
    };
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const visibleProjects = hasMultipleProjects
    ? projectsData
        .slice(startIndex, startIndex + itemsPerPage)
        .concat(
          projectsData.slice(
            0,
            Math.max(0, itemsPerPage - (projectsData.length - startIndex)),
          ),
        )
    : projectsData.slice(startIndex, startIndex + itemsPerPage);

  if (projectsData.length === 0) {
    return (
      <section aria-label="Projetos de sistemas web"
        id="projetos"
        className="py-24 px-margin-mobile min-[1101px]:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-[32px] min-[1101px]:text-[40px] font-black text-black uppercase mb-12">
            Nossos{" "}
            <span className="bg-on-surface text-surface px-4 py-1 inline-block rotate-1">
              Projetos
            </span>
          </h2>
          <div className="bg-background border-4 border-black p-12 shadow-brutalist-2 max-w-2xl mx-auto">
            <span className="material-symbols-outlined text-6xl text-primary mb-4 block">
              construction
            </span>
            <h3 className="text-2xl font-black uppercase mb-2">Em Breve</h3>
            <p className="text-lg text-on-surface-variant">
              Estamos preparando nosso portfólio de sistemas web para exibir
              aqui.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projetos"
      className="py-24 px-margin-mobile min-[1101px]:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
    >
      <div className="absolute inset-0 graph-paper-bg opacity-30 z-0" />
      <div
        className="absolute top-12 left-8 min-[1101px]:left-16 z-0 font-mono text-black/8 text-[100px] min-[1101px]:text-[150px] leading-none select-none pointer-events-none rotate-[-4deg]"
        aria-hidden="true"
      >
        {"{ }"}
      </div>
      <div
        className="absolute bottom-12 right-8 min-[1101px]:bottom-20 min-[1101px]:right-16 z-0 font-mono text-[11px] text-black/10 select-none pointer-events-none leading-relaxed"
        aria-hidden="true"
      >
        <span>{"{"}</span>
        <br />
        <span>{'  "data": []'}</span>
        <br />
        <span>{'  "status": 200'}</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-[32px] min-[1101px]:text-[40px] font-black text-black uppercase mb-12 text-center">
          Projetos de{" "}
          <span className="bg-on-surface text-surface px-4 py-1 inline-block rotate-1">
            Impacto
          </span>
        </h2>

        <div className="flex items-center justify-center gap-4 mb-8">
          {hasMultipleProjects && (
            <button
              onClick={handlePrev}
              className="brutalist-button bg-background text-black p-3"
              aria-label="Projeto anterior"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
          )}

          <div className="flex overflow-hidden w-full max-w-300 justify-center">
            <div className="flex gap-4 items-stretch flex-nowrap overflow-x-auto scrollbar-none">
              {visibleProjects.map((project, index) => {
                const globalIndex = (startIndex + index) % projectsData.length;
                return (
                  <CardPBrutalist
                    key={`${project.title}-${globalIndex}`}
                    title={project.title}
                    img={project.img}
                    link={project.link}
                    info={project.info}
                    members={project.members}
                    isExpanded={expandedCard === globalIndex}
                    onClick={() => handleCardClick(globalIndex)}
                    onSaibaMais={() => setShowPopup(true)}
                    showTopRightImage={true}
                    siteImage={project.siteImage}
                  />
                );
              })}
            </div>
          </div>

          {hasMultipleProjects && (
            <button
              onClick={handleNext}
              className="brutalist-button bg-background text-black p-3"
              aria-label="Próximo projeto"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          )}
        </div>

        {hasMultipleProjects && (
          <div className="flex justify-center gap-2">
            {projectsData.map((_, index) => (
              <span
                key={index}
                className={`w-3 h-3 transition-colors duration-300 ${
                  index === startIndex ? "bg-black" : "bg-surface-variant"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {showPopup && expandedCard !== null && (
        <Popup
          title={projectsData[expandedCard].title}
          img={projectsData[expandedCard].img}
          info={projectsData[expandedCard].info}
          members={projectsData[expandedCard].members}
          siteImage={projectsData[expandedCard].siteImage}
          onClose={() => setShowPopup(false)}
          onPrev={handlePopupPrev}
          onNext={handlePopupNext}
        />
      )}
    </section>
  );
};

export default Projetos;
