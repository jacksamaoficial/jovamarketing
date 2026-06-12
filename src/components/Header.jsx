
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, Link } from 'react-router-dom';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].nav;

  const logoUrl = "https://horizons-cdn.hostinger.com/5557ac8a-0c4a-456a-9daa-180120e29912/f5f05aa33545838869e5e9bf52eb2cf3.png";

  const navLinks = [
    { name: t.solutions, href: '/#solutions' },
    { name: t.about, href: '/#about' },
    { name: t.portfolio, href: '/#portfolio' },
    { name: t.testimonials, href: '/#testimonials' },
    { name: 'Mi web por 1€', href: '/landing-web' },
  ];

  const handleScroll = () => {
    if (window.scrollY > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSmoothScroll = (e) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    const [path, id] = href.split('#');

    if (path === '/' && id) {
      navigate(path);
      setTimeout(() => {
        const targetElement = document.getElementById(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      navigate(href);
    }
    
    if (isOpen) {
      setIsOpen(false);
    }
  };
  
  const handleHomeClick = (e) => {
     e.preventDefault();
     navigate('/');
     window.scrollTo({ top: 0, behavior: 'smooth' });
     if (isOpen) {
      setIsOpen(false);
    }
  };

  const handleCTA = () => {
    navigate('/contact');
    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white py-4 shadow-sm'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" onClick={handleHomeClick} className="flex items-center gap-2 group">
            <img 
              src={logoUrl} 
              alt="JOVAMarketing Logo" 
              className="h-6 md:h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={handleSmoothScroll} 
                className="text-[#0859F6] font-medium hover:text-[#0859F6]/80 transition-colors relative group"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#0859F6] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <LanguageSelector />
            <Button onClick={handleCTA} className="rounded-full shadow-lg hover:shadow-xl transition-all">
              {t.getStarted} <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <LanguageSelector />
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#0859F6] p-2">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-white z-50 md:hidden"
          >
            <div className="container mx-auto px-6 h-full flex flex-col">
              <div className="flex justify-between items-center py-4">
                <Link to="/" onClick={handleHomeClick} className="flex items-center">
                  <img src={logoUrl} alt="JOVAMarketing Logo" className="h-6 w-auto object-contain" />
                </Link>
                <button onClick={() => setIsOpen(false)} className="text-[#0859F6] p-2">
                  <X size={28} />
                </button>
              </div>
              <nav className="flex-grow flex flex-col justify-center items-center gap-8">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={handleSmoothScroll}
                    className="text-3xl font-bold text-[#0859F6] hover:text-[#0859F6] transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>
              <div className="py-8 flex flex-col gap-4">
                <Button className="w-full text-lg py-6 rounded-full" onClick={handleCTA}>
                    {t.getStarted} <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
