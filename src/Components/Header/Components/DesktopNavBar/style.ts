import styled, { keyframes, css } from "styled-components";
import { width } from "../../../../Services/config";
import { Link } from "react-router-dom";

interface Props {
  $activeStyle?: boolean;
}

/* ── Animations ── */
const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Contact CTA button ── */
export const ContactButton = styled(Link)`
  background: linear-gradient(135deg, #FF6600, #ff9651ff);
  color: #fff !important;
  padding: 0.45rem 1.6rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.3px;
  transition: opacity 0.25s, transform 0.25s, box-shadow 0.25s;
  box-shadow: 0 2px 12px rgba(4, 173, 215, 0.3);

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(4, 173, 215, 0.45);
  }
`;

/* ── Logo ── */
export const HeaderImg = styled.img`
  width: 12rem;
  height: 11rem;

  @media (max-width: 1100px) {
    width: 9rem;
    height: 8rem;
  }
`;

export const HeaderUl = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  list-style: none;
`;

export const HeaderText = styled.p`
  color: #fff;
  font-size: 1.4rem;
  font-weight: 500;
  transition: color 0.2s;

  @media screen and (min-width: ${width.largeDesktop}) {
    font-size: 2.3rem;
  }
  @media screen and (min-width: ${width.extraLargeDesktop}) {
    font-size: 3.3rem;
  }
`;

/* ── Trigger wrapper ── */
export const SubMenuContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  overflow: visible;
  cursor: pointer;
  position: relative;

  &:hover ${HeaderText} {
    color: #04add7;
  }
`;

/* ── Arrow ── */
export const SubMenuImg = styled.img<Props>`
  margin-top: 10px;
  margin-left: 6px;
  width: 14px;
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  filter: brightness(0) invert(1);

  ${({ $activeStyle }) =>
    $activeStyle &&
    css`
      transform: rotate(180deg);
      filter: brightness(0) saturate(100%) invert(57%) sepia(93%) saturate(379%)
        hue-rotate(159deg) brightness(97%) contrast(99%);
    `}

  @media screen and (min-width: ${width.extraLargeDesktop}) {
    width: 1vw;
  }
`;

export const SubMenuContainerFather = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

/* ── Dropdown panel ── */
export const SubMenuContainerSon = styled.div<Props>`
  position: absolute;
  top: calc(100% + 18px);
  left: 50%;
  transform: translateX(-50%);
  min-width: 220px;
  width: max-content;

  /* Glass dark card */
  background: rgba(4, 2, 28, 0.97);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(4, 173, 215, 0.18);
  border-radius: 14px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(4, 173, 215, 0.06);
  overflow: hidden;

  /* Coloured top accent line */
  &::before {
    content: "";
    display: block;
    height: 3px;
    background: linear-gradient(to right, #04add7, #fd6300);
  }

  padding: 8px 0 12px;
  z-index: 999;

  ${({ $activeStyle }) =>
    $activeStyle
      ? css`
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          animation: ${fadeDown} 0.25s ease forwards;
        `
      : css`
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.2s, visibility 0.2s;
        `}

  @media screen and (min-width: ${width.largeDesktop}) {
    min-width: 260px;
  }
`;

/* ── Dropdown section label (optional grouping) ── */
export const DropdownLabel = styled.span`
  display: block;
  padding: 10px 20px 4px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(4, 173, 215, 0.7);
`;

/* ── Divider ── */
export const DropdownDivider = styled.div`
  height: 1px;
  background: rgba(255, 255, 255, 0.06);
  margin: 6px 14px;
`;

/* ── Each link row ── */
export const LinkStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 20px;
  width: 100%;
  box-sizing: border-box;
  position: relative;
  transition: background 0.2s;

  /* Left accent bar on hover */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 12%;
    height: 76%;
    width: 3px;
    border-radius: 0 3px 3px 0;
    background: linear-gradient(to bottom, #04add7, #fd6300);
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover {
    background: rgba(4, 173, 215, 0.08);

    &::before {
      opacity: 1;
    }

    a {
      color: #04add7;
    }
  }

  a {
    text-decoration: none;
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.95rem;
    font-weight: 500;
    letter-spacing: 0.2px;
    transition: color 0.2s;
    flex: 1;
  }
`;

/* ── Optional icon slot inside each link ── */
export const LinkIcon = styled.span`
  font-size: 1rem;
  line-height: 1;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
  opacity: 0.8;
`;

/* ── Nav item ── */
export const HeaderLi = styled.li`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.4rem;
  margin-left: 2rem;
  text-decoration: none;
  list-style: none;

  a {
    text-decoration: none;
    color: white;
    list-style: none;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: #04add7;
    }

    @media screen and (min-width: ${width.largeDesktop}) {
      font-size: 2.3rem;
    }
    @media screen and (min-width: ${width.extraLargeDesktop}) {
      font-size: 3.3rem;
    }
  }

  @media screen and (min-width: ${width.extraLargeDesktop}) {
    width: 100%;
    height: 100%;
    font-size: 2.5rem;
  }
`;

export const HeaderUlContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  padding: 0 2rem;
  width: 100%;
  box-sizing: border-box;

  @media screen and (max-width: 1023px) {
    display: none;
  }

  @media screen and (min-width: 1024px) and (max-width: 1279px) {
    padding: 0 1rem;
    gap: 1rem;
  }
`;

/* ── Legacy / unused – kept so other imports don't break ── */
export const SubMenuLine = styled.div`
  width: 95%;
  height: 0.4px;
  background-color: #fff;
`;

export const HeaderTextSection = styled.div`
  width: 100%;
  text-align: left;
  padding: 20px 0;
  background-color: #0a0e17;
  color: #fff;

  h1 {
    font-size: 1.8rem;
    font-weight: bold;
  }

  @media screen and (min-width: ${width.largeDesktop}) {
    h1 {
      font-size: 2.4rem;
    }
  }

  @media screen and (min-width: ${width.extraLargeDesktop}) {
    h1 {
      font-size: 3rem;
    }
  }
`;
