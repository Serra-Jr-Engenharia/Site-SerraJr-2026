import React from 'react';
import Img from '../../../../Assets/Computacao/comp1.png';

import { 
    Presentation, 
    Slogan,
    BannerImg
} from './style';

const Banner: React.FC = () => {
    return (
        <Presentation>
            <Slogan>Desenvolvimento de Software</Slogan>
            <BannerImg src={Img} />
        </Presentation>
    );
};

export default Banner;
