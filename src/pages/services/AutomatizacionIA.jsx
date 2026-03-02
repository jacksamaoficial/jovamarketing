import React, { useEffect } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import iaAnim from '@/animations/Artificial_Intelligence_Chatbot.lottie?url';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const AutomatizacionIA = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutions = [
    'Agentes Comerciales IA: Cualificación y cierre de citas sin intervención humana.',
    'Sistemas Multi-Agente: IAs que colaboran entre sí para resolver procesos operativos complejos.',
    'IA Generativa Interna: Herramientas para que tu equipo cree contenido y propuestas en segundos.',
  ];

  const stats = [
    { label: 'Agentes Abiertos', value: '45+' },
    { label: 'Performance Mejorado', value: '420%' },
    { label: 'Empresas Transformadas', value: '85' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<Zap size={32} />}
        title="Automatización IA"
        subtitle="Equipos digitales que trabajan por ti, 24/7."
        description="Vamos más allá de los chatbots simples. Desarrollamos Agentes de IA autónomos que razonan, ejecutan tareas y aprenden de cada interacción. Desde la cualificación de leads complejos hasta la generación de informes automáticos, integramos inteligencia artificial que actúa como una extensión de tu equipo humano."
        animationUrl={iaAnim}
        button={{ label: 'Crear mi agente IA', icon: <ArrowRight className="ml-2" /> }}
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
          <h2 className="text-4xl font-black text-white mb-8">El futuro es ahora</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Integrar IA en mi negocio
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AutomatizacionIA;
