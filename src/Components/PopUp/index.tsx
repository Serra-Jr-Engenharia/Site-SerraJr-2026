import React, { useEffect, useRef, useState } from "react";
import {
  PopupContainer,
  PopupContent,
  CloseButton,
  PreviewButton,
  Title,
  Image,
  Info,
  Members,
  MembersTitle,
  MembersList,
  Member,
  InfoContent,
  Linkedin,
  LinkedinImg,
  ContentInner,
  Footer,
  SitePreview,
  FullscreenOverlay,
  FullscreenImage,
  FullscreenClose,
  NavButton,
} from "./style";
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
    <PopupContainer
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      onClick={handleOverlayClick}
    >
      <PopupContent ref={contentRef} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <CloseButton type="button" aria-label="Fechar" onClick={onClose}>×</CloseButton>

        {onPrev && (
          <NavButton $side="left" type="button" aria-label="Projeto anterior" onClick={onPrev}>
            <img src={setaEsquerda} alt="" />
          </NavButton>
        )}
        {onNext && (
          <NavButton $side="right" type="button" aria-label="Próximo projeto" onClick={onNext}>
            <img src={setaDireita} alt="" />
          </NavButton>
        )}

        {img && <Image src={img} alt={title} />}
        <Title id="popup-title">{title}</Title>

        <ContentInner>
          {info && (
            <InfoContent>
              <Info>{info}</Info>
            </InfoContent>
          )}

          {members?.length > 0 && (
            <Members>
              <MembersTitle>Membros Envolvidos</MembersTitle>
              <MembersList>
                {members.map((member, index) => (
                  <Member key={index}>
                    {member.link ? (
                      <Linkedin href={member.link} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${member.name}`}>
                        <LinkedinImg src={linkedin} alt="" />
                        {member.name}
                      </Linkedin>
                    ) : (
                      <>
                        <LinkedinImg src={linkedin} alt="" style={{ opacity: 0.3 }} />
                        {member.name}
                      </>
                    )}
                  </Member>
                ))}
              </MembersList>
            </Members>
          )}
        </ContentInner>

        {siteImage && (
          <Footer>
            <PreviewButton type="button" onClick={() => setFullscreen(true)}>
              Visualizar projeto
            </PreviewButton>
          </Footer>
        )}
      </PopupContent>

      {fullscreen && siteImage && (
        <FullscreenOverlay onClick={() => setFullscreen(false)}>
          <FullscreenClose type="button" aria-label="Fechar preview" onClick={() => setFullscreen(false)}>×</FullscreenClose>
          <FullscreenImage src={siteImage} alt="Preview do site" onClick={(e) => e.stopPropagation()} />
        </FullscreenOverlay>
      )}
    </PopupContainer>
  );
};

export default Popup;
