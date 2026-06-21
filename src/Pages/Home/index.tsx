import React from 'react'
import SobreNos from './Components/SobreNos'
import Banner from "./Components/Banner"
import Slider from '../../Components/Slider';

const Home: React.FC = () =>{
    return(
        <div className="text-white flex flex-col justify-center items-center bg-[linear-gradient(to_right_bottom,rgba(4,173,215,0.1)_42%,rgba(253,99,0,0.1)_70%)]">
            <Banner/>
            <SobreNos/>
            <div id="portfolio" className="w-full py-20">
              <Slider/>
            </div>
        </div>
    )
}

export default Home;
