import { BrowserRouter as Router } from 'react-router-dom'
import { Route, Routes } from "react-router-dom";

import Home from './Pages/Home/index';
import Sobre from './Pages/Sobre/index';
import Contato from './Pages/Contato/index';
import Servicos from './Pages/Servicos/index';
import Header from './Components/Header/Main/index';
import Footer from './Components/Footer/index';
import WhatsAppButton from './Components/WhatsAppButton';
import Computacao from './Pages/Computacao/index';
import Mecanica from './Pages/Mecanica/index';
import Websites from './Pages/Websites/index';
import SistemasWeb from './Pages/SistemasWeb/index';
import AppMobile from './Pages/AppMobile/index';
import ManutencaoEquipamentos from './Pages/ManutencaoEquipamentos/index';
import DesenhoTecnico from './Pages/DesenhoTecnico/index';
import Prototipagem from './Pages/Prototipagem/index';
import Automacao from './Pages/Automacao/index';
import SerraLab from './Pages/SerraLab/index'
import ErrorPage from './Pages/ErrorPage/index'
import ScrollToTop from './Components/ScrollToTop';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  useReducedMotion();
  return (
    <div className='App'>
      <Router basename="">
        <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
        <ScrollToTop />
        <Header />
        <main id="main-content">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/SobreNos" element={<Sobre />} />
            <Route path="/contatos" element={<Contato />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/computacao" element={<Computacao />} />
            <Route path="/mecanica" element={<Mecanica />} />
            <Route path="/websites" element={<Websites />} />
            <Route path="/sistemas-web" element={<SistemasWeb />} />
            <Route path="/app-mobile" element={<AppMobile />} />
            <Route path="/manutencao-equipamentos" element={<ManutencaoEquipamentos />} />
            <Route path="/desenho-tecnico" element={<DesenhoTecnico />} />
            <Route path="/prototipagem" element={<Prototipagem />} />
            <Route path="/automacao" element={<Automacao />} />
            <Route path="/serraLab" element={<SerraLab />} />
            <Route path="*" element={<ErrorPage />} />
        </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </Router> 
    </div>
  )
}