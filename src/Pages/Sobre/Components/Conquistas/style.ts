import styled from "styled-components";

export const Section = styled.section`
  width: 100%;
  max-width: 1100px;
  margin: 80px auto;
  padding: 0 20px;
  box-sizing: border-box;
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 50px;
`;

export const SectionTitle = styled.h2`
  font-family: "Poppins", sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #000d1a;
  margin: 0 0 10px;
  letter-spacing: 1px;
  text-transform: uppercase;

  @media (max-width: 600px) {
    font-size: 1.5rem;
  }
`;

export const TitleBar = styled.div`
  width: 60px;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(to right, #fd6300, #04add7);
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
`;

export const AwardCard = styled.div`
  position: relative;
  background: #000d1a;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  aspect-ratio: 1 / 1;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 36px rgba(253, 99, 0, 0.3);
  }

  &:hover img {
    transform: scale(1.06);
  }

  &:hover .overlay {
    opacity: 1;
  }
`;

export const AwardPhoto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
`;

export const Overlay = styled.div.attrs({ className: "overlay" })`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(253, 99, 0, 0.75) 0%,
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: 14px;
`;

export const Caption = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;
