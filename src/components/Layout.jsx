import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import StickyCTA from '@/components/StickyCTA';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

const Layout = () => {
  const { language } = useLanguage();
  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden flex flex-col">
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
        <Toaster />
        {/* Global Sticky CTA */}
        <StickyCTA primaryText={translations[language].hero.ctaPrimary} secondaryText={translations[language].hero.ctaSecondary} />
      </div>
    </>
  );
};

export default Layout;