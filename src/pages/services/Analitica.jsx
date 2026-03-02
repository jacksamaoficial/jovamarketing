import React, { useEffect } from 'react';
import { ArrowRight, BarChart3 } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import analyticsAnim from '@/animations/Business_woman.lottie?url';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const Analitica = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutions = [
    'GA4 & Server-Side Tracking: Medición precisa respetando la privacidad.',
    'Dashboards BI: Visualización clara de KPIs en tiempo real (Looker Studio, Power BI).',
    'Atribución de Ventas: Entiende qué canal fue realmente el responsable de la conversión.',
  ];

  const stats = [
    { label: 'Dashboards Implementados', value: '200+' },
    { label: 'Precisión de Datos', value: '99.8%' },
    { label: 'ROI Rastreado', value: '€500M+' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<BarChart3 size={32} />}
        title="Analítica y BI"
        subtitle="Convierte datos en decisiones estratégicas."
        description="Dejar de adivinar para empezar a saber. Implementamos arquitecturas de medición avanzada que rastrean cada paso del usuario. No te entregamos informes densos; te entregamos dashboards interactivos que muestran qué está pasando con tu inversión."
        animationUrl={analyticsAnim}
        button={{
          label: 'Implementar analytics',
          icon: <ArrowRight className="ml-2" />, 
        }}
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
          <h2 className="text-4xl font-black text-white mb-8">Datos = Poder</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Configurar dashboard
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Analitica;
