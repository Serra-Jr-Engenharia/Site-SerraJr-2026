import React from 'react'
import SobreNos from './Components/SobreNos'
import Banner from "./Components/Banner"
import Slider from '../../Components/Slider';
import ExitIntentModal from './Components/ExitIntentModal';

const Home: React.FC = () =>{
    return(
        <div aria-label="Página inicial" className="text-white flex flex-col justify-center items-center bg-primary dot-grid-bg-navy">
            <Banner/>
            <SobreNos/>
            <div id="portfolio" className="w-full">
              <Slider/>
            </div>
            <ExitIntentModal/>
        </div>
    )
}

export default Home;
