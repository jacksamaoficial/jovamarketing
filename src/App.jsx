
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Contact from '@/pages/Contact';
import Project from '@/pages/Project';
import MarketingDigital from '@/pages/services/MarketingDigital';
import SEOPosicionamiento from '@/pages/services/SEOPosicionamiento';
import DisenoWeb from '@/pages/services/DisenoWeb';
import IntegracionesCRM from '@/pages/services/IntegracionesCRM';
import AutomatizacionIA from '@/pages/services/AutomatizacionIA';
import Branding from '@/pages/services/Branding';
import Analitica from '@/pages/services/Analitica';
import SoporteWeb from '@/pages/services/SoporteWeb';
import LandingWeb from '@/pages/LandingWeb';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider } from '@/contexts/LanguageContext';

function App() {
  const location = useLocation();
  return (
    <LanguageProvider>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Landing de campaña — sin Header/Footer global */}
          <Route path="landing-web" element={<LandingWeb />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="project/:projectId" element={<Project />} />
            <Route path="services/marketing-digital" element={<MarketingDigital />} />
            <Route path="services/seo-posicionamiento" element={<SEOPosicionamiento />} />
            <Route path="services/diseno-web" element={<DisenoWeb />} />
            <Route path="services/integraciones-crm" element={<IntegracionesCRM />} />
            <Route path="services/automatizacion-ia" element={<AutomatizacionIA />} />
            <Route path="services/branding" element={<Branding />} />
            <Route path="services/analitica" element={<Analitica />} />
            <Route path="soporteweb" element={<SoporteWeb />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </LanguageProvider>
  );
}

export default App;
