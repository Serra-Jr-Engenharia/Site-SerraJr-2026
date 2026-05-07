import styled from "styled-components";

export const FooterContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #000d1a;
  padding: 1.125rem 3.75rem;
  justify-items: center;
  p {
    color: white;
    word-break: break-word;
  }

  @media (max-width: 1100px) {
    padding: 1rem 1rem;
  }

  @media (max-width: 768px) {
    padding: 0.75rem 0.75rem;
  }
`;

export const FooterStyle = styled.div`
  min-height: 17vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;

  @media (max-width: 1100px) {
    min-height: auto;
    flex-direction: column;
    gap: 20px;
  }
`;

export const LogosSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex-shrink: 0;
`;

export const LinkToWebsite = styled.p`
  word-break: break-word;
`;

export const InfosSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 1100px) {
    flex-direction: column;
    gap: 15px;
    width: 100%;
  }

  @media (max-width: 768px) {
    gap: 10px;
  }
`;

export const InfoSection = styled.div`
  display: flex;
  justify-content: center;
  text-align: center;
  align-items: center;
  flex-direction: column;
  width: fit-content;
  min-width: 150px;

  p {
    margin: 3px 0;
    font-size: clamp(0.75rem, 2vw, 1rem);
    white-space: nowrap;

    @media (max-width: 768px) {
      white-space: normal;
    }
  }

  h4 {
    margin: 5px 0;
    font-size: clamp(0.875rem, 2.5vw, 1rem);
  }

  @media (max-width: 1100px) {
    width: 100%;
    min-width: unset;
  }
`;

export const LinhaHorizontal = styled.hr`
  width: 100%;
  height: 1px;
  margin: 20px 0;
  border: none;
  background-color: #ffffff33;

  @media (max-width: 768px) {
    margin: 15px 0;
  }
`;

export const CopyRight = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 20px;

  p {
    font-weight: 700;
    margin: 0;
    font-size: clamp(0.75rem, 2vw, 1rem);
  }

  @media (max-width: 1100px) {
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 10px;
    text-align: center;

    p {
      margin: 0;
    }
  }
`;
