import styled from "styled-components";
import { width } from "../../../Services/config";

export const HeaderImg = styled.img`
  width: 12rem;
  height: 11rem;
  margin-left: 3rem;

  @media (max-width: 1100px) {
    width: 9rem;
    height: 8rem;
  }
  @media screen and (min-width: 1024px) {
    display: none;
  }
`;

export const HeaderStyle = styled.div`
  width: 100%;
  height: 17vh;
  background-color: #000d1a;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 2rem;
  box-sizing: border-box;

  @media screen and (max-width: ${width.notebook}) {
    justify-content: flex-start;
  }
`;

export const MenuButtonContainer = styled.div`
  margin-left: auto;
  margin-right: 1.5rem;
`;

export const HeaderTextSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: left;
  background-color: #000d1a;
  width: 100%;
  padding: 20px 0;
  color: #fff;
`;
