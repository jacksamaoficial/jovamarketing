import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import brandingAnim from '@/animations/Blooming_Lotus.lottie?url';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const Branding = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutions = [
    'Naming y Narrativa: Contamos tu historia de forma que conecte emocionalmente.',
    'Sistemas Visuales: Manuales de marca diseñados para la era digital.',
    'Rebranding: Evolución de marcas tradicionales hacia mercados modernos.',
  ];

  const stats = [
    { label: 'Marcas Creadas', value: '180+' },
    { label: 'Reconocimiento Mejorado', value: '350%' },
    { label: 'Industriales Cubiertos', value: '42' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<Sparkles size={32} />}
        title="Branding"
        subtitle="Construimos marcas que se recuerdan y se diferencian."
        description="En la era de la IA, la marca es tu único activo inmutable. Definimos tu propósito, tu voz y tu estética para que no compitas por precio, sino por valor percibido. Creamos sistemas visuales que funcionan desde un favicon hasta una valla publicitaria."
        animationUrl={brandingAnim}
        button={{ label: 'Definir mi marca', icon: <ArrowRight className="ml-2" /> }}
      />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-[#0745d5]/10 to-transparent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-black text-[#0745d5] mb-4">{stat.value}</div>
                <p className="text-lg text-[#353535]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-black text-[#0745d5] mb-12 uppercase">
            Soluciones Incluidas
          </h2>
          <div className="space-y-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-[#0745d5]/5 rounded-lg border border-[#0745d5]/20"
              >
                <p className="text-lg text-[#353535]">{solution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0745d5]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-8">Tu marca merece brillar</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Crear mi identidad de marca
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Branding;
