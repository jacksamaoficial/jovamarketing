import React from 'react';
import { Search, BarChart2, Pencil, Code, Cpu, Heart, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const iconMap = {
  Search,
  BarChart2,
  Pencil,
  Code,
  Cpu,
  Heart,
  ShoppingCart,
};

const serviceRoutes = {
  'marketing-digital': '/services/marketing-digital',
  'seo-posicionamiento': '/services/seo-posicionamiento',
  'diseno-web': '/services/diseno-web',
  'integraciones-crm-hrm': '/services/integraciones-crm',
  'automatizacion-agentes-ia': '/services/automatizacion-ia',
  'branding': '/services/branding',
  'analitica-bi': '/services/analitica',
};

const Card = ({ service }) => {
  const navigate = useNavigate();
  const Icon = iconMap[service.icon] || Search;
  
  const handleClick = () => {
    const route = serviceRoutes[service.id];
    if (route) {
      navigate(route);
    }
  };

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 p-4">
      <div 
        onClick={handleClick}
        className="h-full bg-white rounded-lg shadow-lg flex flex-col p-10 cursor-pointer hover:shadow-[0_0_20px_#0745d5]/30 transition-all duration-300 hover:scale-105" 
        style={{ fontFamily: 'Poppins, sans-serif' }}
      >
        <div className="flex-shrink-0 mb-4">
          <Icon size={32} className="text-[#0745d5]" />
        </div>
        <h3 className="text-xl font-bold text-[#353535] mb-2">{service.title}</h3>
        <ul className="flex-grow text-[#353535] text-base list-disc list-inside space-y-1">
          {(service.solutions || []).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Card;
