import styled from "styled-components";

export const WhatsAppButtonContainer = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 999;
  animation: fadeIn 0.3s ease-in;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #25d366 0%, #20ba5c 100%);
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    text-decoration: none;

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
    }

    &:active {
      transform: scale(0.95);
    }

    img {
      filter: brightness(0) invert(1);
    }
  }

  @media (max-width: 768px) {
    bottom: 20px;
    right: 20px;

    a {
      width: 55px;
      height: 55px;

      img {
        width: 28px;
        height: 28px;
      }
    }
  }
`;
