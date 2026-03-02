import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MonitorSmartphone } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import designAnim from '@/animations/Data_protection_isometric.lottie?url';
import { Button } from '@/components/ui/button';
import { animate, waapi, utils, stagger } from 'animejs';


const DisenoWeb = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const solutionsRef = useRef({});

  const solutions = [
    { title: 'Diseño web', description: 'Interfaces intuitivas y modernas que convierten.' },
    { title: 'Landings Page', description: 'Páginas de alta conversión optimizadas para resultados.' },
    { title: 'Blogs', description: 'Plataformas de contenido estratégico y SEO.' },
    { title: 'Ecommerce', description: 'Tiendas online con experiencia de compra excepcional.' },
  ];

  // Animaciones con animejs
  useEffect(() => {
    // Diseño web - WAAPI Animation
    if (solutionsRef.current['design']) {
      waapi.animate(solutionsRef.current['design'], {
        x: '17rem',
        rotate: 180,
        loop: 3,
        alternate: true,
      });
    }

    // Landings Page - Stagger Animation
    if (solutionsRef.current['landings']) {
      waapi.animate(solutionsRef.current['landings'], {
        y: {
          to: [0, -30, 0],
          ease: 'out(4)',
          duration: 1000,
        },
        rotate: { from: -180, to: 0, ease: 'out(3)' },
        scale: { to: [0.65, 1, 0.65], ease: 'inOut(3)' },
        duration: 500,
        loop: true,
      });
    }

    // Blogs - Stagger Animation
    if (solutionsRef.current['blogs']) {
      animate(solutionsRef.current['blogs'], {
        y: stagger(['2.75rem', '-2.75rem']),
        delay: stagger([0, 500]),
      });
    }

    // Ecommerce - Stagger Animation
    if (solutionsRef.current['ecommerce']) {
      animate(solutionsRef.current['ecommerce'], {
        x: '17rem',
        rotate: 90,
        delay: stagger(250, { use: 'data-index', total: 2, reversed: true }),
      });
    }
  }, []);

  const stats = [
    { label: 'Webs Diseñadas', value: '200+' },
    { label: 'Satisfacción Cliente', value: '98%' },
    { label: 'Mejora de Velocidad', value: '3.2x' },
  ];

  return (
    <div className="bg-white pt-20">
      <ServiceHero
        icon={<MonitorSmartphone size={32} />}
        title="Diseño Web"
        subtitle="Creamos experiencias digitales que se ven bien y convierten mejor."
        description="Diseñamos sitios web pensados para negocio: rápidos, claros y enfocados en conversión. Desde la arquitectura de contenido hasta la interfaz final, cada decisión visual está orientada a guiar al usuario hacia la acción y transformar visitas en oportunidades reales."
        animationUrl={designAnim}
        button={{ label: 'Ver portafolio de diseños', icon: <ArrowRight className="ml-2" /> }}
      />

      {/* Stats Section */}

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
          <h2 className="text-4xl font-black text-center text-[#0745d5] mb-12 uppercase">
            Soluciones web para tu negocio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => {
              const keys = ['design', 'landings', 'blogs', 'ecommerce'];
              return (
                <motion.div
                  key={index}
                  ref={(el) => {
                    if (el) solutionsRef.current[keys[index]] = el;
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 bg-[#0745d5]/5 rounded-lg border border-[#0745d5]/20 hover:shadow-lg transition-shadow"
                  data-index={index}
                >
                  <h3 className="text-xl font-bold text-[#0745d5] mb-2">{solution.title}</h3>
                  <p className="text-lg text-[#353535]">{solution.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0745d5]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-8">Tu web merece brillar</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Diseñar mi web
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default DisenoWeb;
