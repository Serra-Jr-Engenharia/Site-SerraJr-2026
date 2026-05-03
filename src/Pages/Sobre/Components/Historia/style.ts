import { styled } from "styled-components";
import { SwiperSlide } from 'swiper/react';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 1000px;
    max-width: 100%;
    margin: 100px 0;
    position: relative;

  /* Estilizando setas */
    .swiper-button-next,
    .swiper-button-prev {
        color: white;
        padding: 8px;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        transition: all 0.3s;

        &:hover {
            color: #04add7;
            transform: scale(1.2);
        }
    }

  /* Estilizando bolinhas da paginação */
    .swiper-pagination-bullet {
        background-color: gray;
        width: 10px;
        height: 10px;
        margin: 0 5px;
        opacity: 0.7;

        &:hover {
            background-color: #04add7;
            transform: scale(1.2);
        }

        &.swiper-pagination-bullet-active {
            background-color: white;
            transform: scale(1.2);
        }
    }

    @media (max-width: 1100px) {
        .swiper-button-next,
        .swiper-button-prev {
            display: none;
        }
        margin: 50px 0;
    }

`;


export const StyledSwiperSlide = styled(SwiperSlide)`
    display: flex !important;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 0 60px;
    box-sizing: border-box;

    @media (max-width: 1100px) {
        flex-direction: column-reverse;
        padding: 20px 16px 40px;
        gap: 16px;
    }
`;

export const CardContainer = styled.div`
    width: 1000px;
    height: 400px;
    margin: 20px;
    border-radius: 12px;
    margin-bottom: 20px;
    background-color: #000D1A;
    overflow: hidden;

    .swiper {
        width: 100%;
        height: 100%;
    }

    @media(max-width: 1100px) {
        width: 90%;
        height: auto;

        .swiper {
            height: auto;
        }
    }
`

export const CarouselContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`

export const Title = styled.h1`
    color: black;
    margin: 0;
`

export const TextAbout = styled.p`
    font-weight: 600;
    font-size: 18px;
    text-align: justify;
    width: 400px;
    flex-shrink: 0;
    color: white;
    margin: 0;

    @media (max-width: 1100px) {
        width: 100%;
        font-size: 14px;
    }
`
export const ImageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
`

export const Image = styled.img`
    border-radius: 12px;
    height: 310px;
    width: auto;
    object-fit: cover;

    @media(max-width: 1100px) {
        height: auto;
        width: 100%;
        max-height: 260px;
        object-fit: cover;
    }
`

export const ImageCaption = styled.span`
    color: #a0aec0;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-transform: uppercase;
`

export const Retangulo = styled.hr`
    margin: 0;
    width: 400px;
    max-width: 80%;
    height: 5px;
    background-color: #000000;
    border: none;
`

export const Botao = styled.button`
    background-color: none;
    margin: 0;
    border: none;
    z-index: 10;

    :hover{
        cursor: pointer;
        opacity: 90%;
        transition: 3ms;
    }

`
