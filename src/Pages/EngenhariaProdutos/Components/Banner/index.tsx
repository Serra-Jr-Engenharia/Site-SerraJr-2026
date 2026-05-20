import React from 'react';
import Img from '../../../../Assets/Mecanica/mecanicaImage.svg';

import { 
    Presentation, 
    Slogan,
    BannerImg
} from './style';

const Banner: React.FC = () => {
    return (
        <Presentation>
            <Slogan>Engenharia e Des. de Produtos</Slogan>
            <BannerImg src={Img} />
        </Presentation>
    );
};

export default Banner;
