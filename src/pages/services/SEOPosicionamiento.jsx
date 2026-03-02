import React, { useEffect } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import seoAnim from '@/animations/Home_element.lottie?url';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const SEOPosicionamiento = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutions = [
    'Auditoría y SEO Técnico: Core Web Vitals, velocidad de carga e indexabilidad profunda.',
    'Estrategia de Contenidos: Creación de clusters temáticos para dominar nichos de mercado.',
    'Link Building de Autoridad: Relaciones públicas digitales para elevar la confianza de tu dominio.',
  ];

  const stats = [
    { label: 'Posiciones Ganadas', value: '+500' },
    { label: 'Visibilidad Mejorada', value: '280%' },
    { label: 'Dominios Gestionados', value: '80+' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<Search size={32} />}
        title="SEO y Posicionamiento"
        subtitle="Haz que tus clientes te encuentren antes que a tu competencia."
        description="El SEO moderno no trata de engañar a los algoritmos, sino de convencer a los usuarios. Construimos autoridad digital mediante una arquitectura técnica impecable y contenido que responde exactamente a la intención de búsqueda. No solo buscamos liderar resultados; buscamos el clic que genera negocio."
        animationUrl={seoAnim}
        button={{ label: 'Solicitar auditoría SEO', icon: <ArrowRight className="ml-2" /> }}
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
          <h2 className="text-4xl font-black text-white mb-8">Domina tu nicho de mercado</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Comenzar estrategia SEO
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default SEOPosicionamiento;
