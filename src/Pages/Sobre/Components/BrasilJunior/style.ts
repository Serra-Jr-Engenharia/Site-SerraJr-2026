import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(4, 173, 215, 0.4); }
  50%       { box-shadow: 0 0 0 14px rgba(4, 173, 215, 0); }
`;

export const BrasilJuniorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 50px;
  padding: 60px 50px;
  background: linear-gradient(135deg, rgba(4, 173, 215, 0.08) 0%, rgba(253, 99, 0, 0.06) 100%);
  border: 1px solid rgba(4, 173, 215, 0.2);
  border-radius: 20px;
  margin: 80px auto;
  max-width: 900px;
  width: calc(100% - 40px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
    padding: 40px 24px;
  }
`;

export const SealWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const SealImage = styled.img`
  width: 160px;
  height: auto;
  max-width: 100%;
  border-radius: 10%;
  animation: ${pulse} 3s ease-in-out infinite;

  @media (max-width: 768px) {
    width: 80px;
  }
`;

export const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Title = styled.h3`
  font-family: "Poppins", sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  background: linear-gradient(to right, #04add7, #fd6300);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    text-align: center;
  }
`;

export const Description = styled.p`
  font-size: 1.05rem;
  color: #444;
  line-height: 1.7;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 0.95rem;
    text-align: center;
  }
`;
