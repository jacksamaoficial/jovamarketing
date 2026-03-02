import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ServiceHero from '@/components/ServiceHero';
import gearsAnimationUrl from '@/animations/Gears Animation.lottie?url';

const IntegracionesCRM = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutions = [
    'Sincronización Multiplataforma: Eliminación de duplicidades y errores manuales.',
    'Workflows de Ventas: Automatización de la asignación de leads y seguimiento.',
    'Middleware y APIs: Conexiones personalizadas donde las herramientas estándar no llegan.',
  ];

  const stats = [
    { label: 'Integraciones Realizadas', value: '120+' },
    { label: 'Horas Ahorradas Mensuales', value: '500k' },
    { label: 'Sincronización de Datos', value: '100%' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<Network size={32} />}
        title="Integraciones CRM y HRM"
        subtitle="Conecta tus herramientas y automatiza tus procesos clave."
        description="El caos de datos frena el crecimiento. Unificamos tu ecosistema tecnológico (HubSpot, Salesforce, SAP) para que la información fluya sin silos. Conectamos el marketing con las ventas y los recursos humanos, creando una única fuente de verdad que permite escalar operaciones sin aumentar el equipo administrativo."
        animationUrl={gearsAnimationUrl}
        button={{ label: 'Analizar tu stack tecnológico', icon: <ArrowRight className="ml-2" /> }}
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
          <h2 className="text-4xl font-black text-white mb-8">Elimina silos de datos</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Conectar mis herramientas
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default IntegracionesCRM;
