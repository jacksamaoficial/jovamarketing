
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';
// StickyCTA moved to Layout for global visibility

const Hero = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].hero;
  
  const handleCTAClick = () => {
    navigate('/contact');
  };
  
  const handleViewWorkClick = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Rotating phrases inserted into headline
  const rotating = ['Marketing digital', 'Automatización', 'Inteligencia artificial', 'Análisis de datos', 'Diseño web', 'Branding'];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentWord((p) => (p + 1) % rotating.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0859F6]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0859F6]/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-left md:text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0859F6]/5 border border-[#0859F6]/10 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#0859F6]" />
            <span className="text-sm text-[#0859F6] font-bold uppercase tracking-wider">{t.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight text-[#0859F6] uppercase tracking-tight"
          >
            {t.title}
            <br />
            <span className="block normal-case text-[#8902B3] hero-word-zen">
              {rotating[currentWord]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto font-medium"
          >
            {t.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-start md:justify-center"
          >
            <Button
              onClick={handleCTAClick}
              size="lg"
              className="px-8 py-6 text-lg rounded-full group shadow-lg shadow-[#0859F6]/20"
            >
              {t.ctaPrimary}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={handleViewWorkClick}
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg rounded-full hover:shadow-lg transition-all"
            >
              {t.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-[#0859F6]/20 rounded-full flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-[#0859F6] rounded-full"
              />
            </motion.div>
          </motion.div>

      {/* Sticky CTA moved to global Layout */}
    </section>
  );
};

export default Hero;
