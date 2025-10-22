
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import OfertaPage from './pages/OfertaPage';
import CennikPage from './pages/CennikPage';
import GaleriaPage from './pages/GaleriaPage';
import KontaktPage from './pages/KontaktPage';
import FAQPage from './pages/FAQPage';
import RegulaminPage from './pages/RegulaminPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="oferta" element={<OfertaPage />} />
          <Route path="cennik" element={<CennikPage />} />
          <Route path="galeria" element={<GaleriaPage />} />
          <Route path="kontakt" element={<KontaktPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="regulamin" element={<RegulaminPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
