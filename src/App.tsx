import { Suspense, lazy } from 'react';
import { BrowserRouter as Router } from 'react-router-dom'
import { Route, Routes } from "react-router-dom";

import Header from './Components/Header/Main/index';
import Footer from './Components/Footer/index';
import WhatsAppButton from './Components/WhatsAppButton';
import ScrollToTop from './Components/ScrollToTop';
import { useReducedMotion } from './hooks/useReducedMotion';

// Lazy loading das páginas para melhorar a performance (Code Splitting)
const Home = lazy(() => import('./Pages/Home/index'));
const Sobre = lazy(() => import('./Pages/Sobre/index'));
const Contato = lazy(() => import('./Pages/Contato/index'));
const Servicos = lazy(() => import('./Pages/Servicos/index'));
const Computacao = lazy(() => import('./Pages/Computacao/index'));
const Mecanica = lazy(() => import('./Pages/Mecanica/index'));
const Websites = lazy(() => import('./Pages/Websites/index'));
const SistemasWeb = lazy(() => import('./Pages/SistemasWeb/index'));
const AppMobile = lazy(() => import('./Pages/AppMobile/index'));
const ManutencaoEquipamentos = lazy(() => import('./Pages/ManutencaoEquipamentos/index'));
const DesenhoTecnico = lazy(() => import('./Pages/DesenhoTecnico/index'));
const Prototipagem = lazy(() => import('./Pages/Prototipagem/index'));
const Automacao = lazy(() => import('./Pages/Automacao/index'));
const SerraLab = lazy(() => import('./Pages/SerraLab/index'));
const ErrorPage = lazy(() => import('./Pages/ErrorPage/index'));

export default function App() {
  useReducedMotion();
  return (
    <div className='App'>
      <Router basename="">
        <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
        <ScrollToTop />
        <Header />
        <main id="main-content">
          <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-background"><div className="w-12 h-12 border-4 border-black border-t-primary rounded-full animate-spin"></div></div>}>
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
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
      </Router> 
    </div>
  )
}