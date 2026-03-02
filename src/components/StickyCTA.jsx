import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const StickyCTA = ({ primaryText = 'Solicitar presupuesto', secondaryText = 'Agendar llamada' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pct = window.scrollY / window.innerHeight * 100;
      setVisible(pct > 25);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed right-6 bottom-6 z-50 flex gap-3 items-center">
      <Button size="md" className="px-5 py-3 rounded-full shadow-lg hover:shadow-[0_0_20px_#0745d5]/50 hover:scale-105 transform transition">
        {primaryText}
        <ArrowRight className="ml-2" />
      </Button>
      <Button size="md" variant="outline" className="px-5 py-3 rounded-full border-2 border-[#0745d5] text-[#0745d5] hover:bg-[#0745d5]/10 hover:shadow-[0_0_16px_#0745d5]/30 transition-all duration-300">
        {secondaryText}
      </Button>
    </div>
  );
};

export default StickyCTA;
