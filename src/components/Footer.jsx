
import React from 'react';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { toast } from "@/components/ui/use-toast";
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

const Footer = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].footer;

  const logoUrl = "https://horizons-cdn.hostinger.com/5557ac8a-0c4a-456a-9daa-180120e29912/f5f05aa33545838869e5e9bf52eb2cf3.png";

  const handleSocialClick = () => {
    toast({
      title: "Feature Not Implemented 🚧",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleNavClick = (e) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    const [path, id] = href.split('#');

    if (path === '/' || path === '') {
      navigate('/');
      setTimeout(() => {
        if (id) {
          const targetElement = document.getElementById(id);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      handleSocialClick();
    }
  };

  const footerSections = [
    {
      title: t.quickLinks,
      links: [
        { name: t.links.home, href: '/#' },
        { name: t.links.solutions, href: '/#solutions' },
        { name: t.links.portfolio, href: '/#portfolio' },
        { name: t.links.about, href: '/#about' },
      ],
    },
    {
      title: t.company,
      links: [
        { name: t.links.contact, href: '/contact' },
        { name: t.links.careers, href: '#' },
        { name: t.links.privacy, href: '#' },
        { name: t.links.terms, href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Github size={20} />, name: 'Github' },
    { icon: <Twitter size={20} />, name: 'Twitter' },
    { icon: <Linkedin size={20} />, name: 'Linkedin' },
    { icon: <Instagram size={20} />, name: 'Instagram' },
  ];

  return (
    <footer className="bg-white border-t border-[#0745d5]/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link 
              to="/" 
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block mb-4 group"
            >
              <img 
                src={logoUrl} 
                alt="JOVAMarketing Logo" 
                className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </Link>
            <p className="text-gray-600 font-medium">{t.tagline}</p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <p className="font-bold text-[#0745d5] mb-6 uppercase tracking-wider text-sm">{section.title}</p>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      onClick={(e) => {
                        if (link.href === '/contact') {
                          e.preventDefault();
                          navigate('/contact');
                        } else if (link.href.includes('#')) {
                          handleNavClick(e);
                        } else {
                          e.preventDefault();
                          handleSocialClick();
                        }
                      }} 
                      className="text-gray-600 hover:text-[#0745d5] transition-colors duration-300 font-medium">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-bold text-[#0745d5] mb-6 uppercase tracking-wider text-sm">{t.connectWithUs}</p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <button 
                  key={social.name} 
                  onClick={handleSocialClick} 
                  className="w-10 h-10 rounded-full bg-[#0745d5]/5 flex items-center justify-center text-[#0745d5] hover:bg-[#0745d5] hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[#0745d5]/10 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} JOVAMarketing. {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
