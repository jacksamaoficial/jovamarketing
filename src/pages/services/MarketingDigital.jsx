import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Lottie from 'lottie-react';
import JSZip from 'jszip';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import socialMediaAnimationUrl from '@/animations/social_media_marketing.lottie?url';

const MarketingDigital = () => {
  const { language } = useLanguage();

  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // load .lottie file and extract inner JSON with JSZip
  useEffect(() => {
    const loadAnimation = async () => {
      try {
        const resp = await fetch(socialMediaAnimationUrl);
        const blob = await resp.blob();
        const zip = await JSZip.loadAsync(blob);
        const jsonFiles = Object.keys(zip.files).filter((name) => name.endsWith('.json'));
        const prioritized = [
          ...jsonFiles.filter((name) => name.startsWith('animations/')),
          ...jsonFiles.filter((name) => !name.startsWith('animations/')),
        ];

        let validAnimation = null;
        for (const fileName of prioritized) {
          const text = await zip.file(fileName).async('string');
          const parsed = JSON.parse(text);
          const isLottieAnimation =
            parsed &&
            typeof parsed === 'object' &&
            Array.isArray(parsed.layers) &&
            !!parsed.v &&
            !!parsed.fr;

          if (isLottieAnimation) {
            validAnimation = parsed;
            break;
          }
        }

        if (validAnimation) {
          setAnimationData(validAnimation);
        }
      } catch (err) {
        console.error('failed to load lottie', err);
      }
    };

    if (socialMediaAnimationUrl) {
      loadAnimation();
    }
  }, []);

  const solutions = [
    'Estrategia Digital 360º: Visión holística del funnel de ventas.',
    'Paid Media Inteligente: Gestión avanzada en Google Ads, Meta y LinkedIn enfocada a CPA.',
    'Inbound & Growth Marketing: Experimentación rápida para encontrar canales de tracción escalables.',
    'CRO & Nurturing: Optimización del ratio de conversión y maduración de leads mediante automatización.',
  ];

  const stats = [
    { label: 'ROI Promedio', value: '340%' },
    { label: 'Conversión Mejorada', value: '125%' },
    { label: 'Clientes Activos', value: '150+' },
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0745d5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 text-[#0745d5] uppercase">
              Marketing Digital
            </h1>
            <p className="text-3xl md:text-4xl font-bold text-[#353535] mb-8 max-w-3xl">
              Impulsamos tu crecimiento con estrategias digitales diseñadas para convertir.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-8">
            {/* Left Column - Text */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#353535] leading-relaxed"
            >
              En un ecosistema saturado, la visibilidad no basta. Necesitas relevancia. Nos alejamos de las métricas de vanidad para enfocarnos en el ROI real. Combinamos psicología de consumo, análisis de datos y tecnología de vanguardia para crear ecosistemas de venta que no solo atraen tráfico, sino que lo retienen y lo transforman en embajadores de marca.
            </motion.p>

            {/* Right Column - Lottie Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center"
            >
              {animationData ? (
                <Lottie
                  animationData={animationData}
                  loop
                  autoplay
                  className="w-full max-w-md"
                />
              ) : (
                <div className="w-full max-w-md h-96 bg-[#0745d5]/10 rounded-lg flex items-center justify-center border-2 border-dashed border-[#0745d5]/30">
                  <p className="text-[#353535]">Cargando animación...</p>
                </div>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button size="lg" className="px-8 py-6 text-lg rounded-full shadow-lg shadow-[#0745d5]/20">
              Solicitar presupuesto
              <ArrowRight className="ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          <h2 className="text-4xl font-black text-white mb-8">¿Listo para crecer?</h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg rounded-full bg-white text-[#0745d5] hover:bg-white/90 shadow-lg"
          >
            Iniciar proyecto
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default MarketingDigital;
