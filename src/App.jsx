import React, { useCallback, useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Intro } from './components/Intro/Intro';
import { StoreDrawers } from './components/Drawers/StoreDrawers';
import { WhatsAppButton } from './components/WhatsAppButton/WhatsAppButton';
import { Home } from './pages/Home/Home';
import { Catalog } from './pages/Catalog/Catalog';
import { ProductDetails } from './pages/ProductDetails/ProductDetails';
import { AboutSection } from './sections/AboutSection/AboutSection';
import { BenefitsSection } from './sections/BenefitsSection/BenefitsSection';
import { StoresSection } from './sections/StoresSection/StoresSection';
import { FinalCTA } from './sections/FinalCTA/FinalCTA';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AboutPage() {
  return (
    <main className="page-offset">
      <AboutSection />
      <BenefitsSection />
      <StoresSection />
    </main>
  );
}

function ContactPage() {
  return (
    <main className="page-offset">
      <StoresSection />
      <FinalCTA />
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="page-offset section-padding">
      <div className="container" style={{ textAlign: 'center', paddingBlock: '5rem' }}>
        <span className="eyebrow">Página não encontrada</span>
        <h1 className="section-title" style={{ marginTop: '0.8rem' }}>Vamos encontrar o caminho.</h1>
        <Link to="/" className="btn btn-dark" style={{ marginTop: '1.5rem' }}>
          <ArrowLeft size={17} />
          <span>Voltar ao início</span>
        </Link>
      </div>
    </main>
  );
}

export function App() {
  const [introVisible, setIntroVisible] = useState(
    () => window.sessionStorage.getItem('bmoveis_intro_seen') !== 'true'
  );

  const finishIntro = useCallback(() => {
    window.sessionStorage.setItem('bmoveis_intro_seen', 'true');
    setIntroVisible(false);
  }, []);

  const replayIntro = useCallback(() => setIntroVisible(true), []);

  return (
    <>
      <ScrollToTop />
      <Intro isVisible={introVisible} onComplete={finishIntro} />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Catalog />} />
        <Route path="/ofertas" element={<Catalog offersOnly />} />
        <Route path="/produto/:slug" element={<ProductDetails />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer onReplayIntro={replayIntro} />
      <StoreDrawers />
      <WhatsAppButton />
    </>
  );
}
