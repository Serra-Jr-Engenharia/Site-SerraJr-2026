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
  background: linear-gradient(to right, #04add7, #fd6300);
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const PhotoCard = styled.div`
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  background: #000d1a;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  aspect-ratio: 4/3;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(4, 173, 215, 0.25);
  }

  &:hover img {
    transform: scale(1.05);
  }

  &:hover .overlay {
    opacity: 1;
  }
`;

export const Photo = styled.img`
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
    rgba(0, 13, 26, 0.85) 0%,
    rgba(0, 13, 26, 0.2) 60%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: 16px;
`;

export const Caption = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;
