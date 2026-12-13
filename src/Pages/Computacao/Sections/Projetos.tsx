import React, { useState, useEffect } from "react";
import CardPBrutalist from "../../../Components/CardPBrutalist";
import Popup from "../../../Components/PopUp";
import GridMotionLayer from "../../../Components/GridMotionLayer";
import { useProjectsByService } from "../../../hooks/useSanityContent";

const Projetos: React.FC = () => {
  const { projects: projectsData } = useProjectsByService("computacao");
  const [expandedCard, setExpandedCard] = useState<number | null>(0);
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [showPopup, setShowPopup] = useState(false);

  const safeStartIndex =
    projectsData.length > 0 ? startIndex % projectsData.length : 0;
  const safeExpandedCard =
    expandedCard !== null && projectsData.length > 0
      ? expandedCard % projectsData.length
      : null;

  const handleCardClick = (index: number) => {
    setExpandedCard(index === safeExpandedCard ? null : index);
  };

  const handleNext = () => {
    if (projectsData.length === 0) return;
    setStartIndex((prev) => (prev + 1) % projectsData.length);
    setExpandedCard((prev) =>
      prev === null ? 0 : (prev + 1) % projectsData.length,
    );
  };

  const handlePrev = () => {
    if (projectsData.length === 0) return;
    setStartIndex((prev) =>
      prev === 0 ? projectsData.length - 1 : (prev - 1) % projectsData.length,
    );
    setExpandedCard((prev) =>
      prev === null
        ? 0
        : prev === 0
          ? projectsData.length - 1
          : (prev - 1) % projectsData.length,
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

  const needsCarousel = projectsData.length > itemsPerPage;

  const visibleProjects = needsCarousel
    ? projectsData
        .slice(safeStartIndex, safeStartIndex + itemsPerPage)
        .concat(
          projectsData.slice(
            0,
            Math.max(
              0,
              itemsPerPage - (projectsData.length - safeStartIndex),
            ),
          ),
        )
    : projectsData;

  if (projectsData.length === 0) {
    return (
      <section
        aria-label="Projetos de computação"
        id="projetos"
        className="py-24 px-margin-mobile desktop:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-[32px] desktop:text-[40px] font-black text-black uppercase mb-12">
            Nossos{" "}
            <span className="bg-secondary-container text-primary px-4 py-1 inline-block rotate-1">
              Projetos
            </span>
          </h2>
          <div className="bg-background border-4 border-black p-12 shadow-brutalist-2 max-w-2xl mx-auto">
            <span className="material-symbols-outlined text-6xl text-primary mb-4 block">
              construction
            </span>
            <h3 className="text-2xl font-black uppercase mb-2">Em Breve</h3>
            <p className="text-lg text-on-surface-variant">
              Estamos preparando nosso portfólio para exibir aqui.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Projetos de computação"
      id="projetos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
    >
      <div className="absolute inset-0 blueprint-bg opacity-30 z-0" />
      <GridMotionLayer variant="blueprint" />
      <div
        className="absolute top-12 left-8 desktop:left-16 z-[0] font-black text-black/8 text-[100px] desktop:text-[150px] leading-none select-none pointer-events-none rotate-[-4deg]"
        aria-hidden="true"
      >
        {"</>"}
      </div>
      <div
        className="absolute bottom-12 right-8 desktop:bottom-20 desktop:right-16 z-[0] font-mono text-[11px] text-black/10 select-none pointer-events-none leading-relaxed"
        aria-hidden="true"
      >
        <span>git commit -m "deploy"</span>
        <br />
        <span>npm run build</span>
        <br />
        <span>{"> deploy --prod"}</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-[32px] desktop:text-[40px] font-black text-black uppercase mb-12 text-center">
          Projetos de{" "}
          <span className="bg-secondary-container text-primary px-4 py-1 inline-block rotate-1">
            Impacto
          </span>
        </h2>

        <div className="flex items-center justify-center gap-4 mb-8">
          {needsCarousel && (
            <button
              onClick={handlePrev}
              className="brutalist-button bg-background text-black p-3"
              aria-label="Projeto anterior"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
          )}

          <div className="flex overflow-hidden w-full max-w-[75rem] justify-center">
            <div className="flex gap-4 items-stretch flex-nowrap overflow-x-auto scrollbar-none">
              {visibleProjects.map((project, index) => {
                const globalIndex = needsCarousel
                  ? (safeStartIndex + index) % projectsData.length
                  : index;
                return (
                  <CardPBrutalist
                    key={project.id ?? `${project.title}-${globalIndex}`}
                    title={project.title}
                    description={project.description}
                    img={project.img}
                    link={project.link}
                    info={project.info}
                    members={project.members}
                    isExpanded={safeExpandedCard === globalIndex}
                    onClick={() => handleCardClick(globalIndex)}
                    onSaibaMais={() => setShowPopup(true)}
                    showTopRightImage={true}
                    siteImage={project.siteImage}
                  />
                );
              })}
            </div>
          </div>

          {needsCarousel && (
            <button
              onClick={handleNext}
              className="brutalist-button bg-background text-black p-3"
              aria-label="Próximo projeto"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          )}
        </div>

        {needsCarousel && (
          <div className="flex justify-center gap-2">
            {projectsData.map((_, index) => (
              <span
                key={index}
                className={`w-3 h-3 transition-colors duration-300 ${
                  index === safeStartIndex ? "bg-black" : "bg-surface-variant"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {showPopup && safeExpandedCard !== null && (
        <Popup
          title={projectsData[safeExpandedCard].title}
          img={projectsData[safeExpandedCard].img}
          info={projectsData[safeExpandedCard].info}
          members={projectsData[safeExpandedCard].members}
          siteImage={projectsData[safeExpandedCard].siteImage}
          onClose={() => setShowPopup(false)}
          onPrev={projectsData.length > 1 ? handlePopupPrev : undefined}
          onNext={projectsData.length > 1 ? handlePopupNext : undefined}
        />
      )}
    </section>
  );
};

export default Projetos;
