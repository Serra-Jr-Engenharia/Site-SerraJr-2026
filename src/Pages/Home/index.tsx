import React from 'react'
import Computacao from './Components/Computacao'
import Mecanica from "./Components/Mecanica"
import SobreNos from './Components/SobreNos'
import Banner from "./Components/Banner"
import Slider from '../../Components/Slider';

const Home: React.FC = () =>{
    return(
        <div className="text-white flex flex-col justify-center items-center bg-[linear-gradient(to_right_bottom,rgba(4,173,215,0.1)_42%,rgba(253,99,0,0.1)_70%)] gap-20 max-[1100px]:gap-10">
            <Banner/>
            <Computacao/>
            <Mecanica/>
            <SobreNos/>
            <div id="portfolio" className="w-full">
              <Slider/>
            </div>
        </div>
    )
}

export default Home;
