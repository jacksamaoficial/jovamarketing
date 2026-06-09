import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import JSZip from 'jszip';

/**
 * Reusable hero component with two columns: copy + lottie animation.
 * Props:
 * - title, subtitle, description, children (optional extra copy)
 * - icon: optional react-node displayed before title
 * - animationUrl: imported asset URL (?url) for .lottie file
 * - button: { label, onClick, icon, className }
 */
const ServiceHero = ({
  icon,
  title,
  subtitle,
  description,
  animationUrl,
  button,
}) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const resp = await fetch(animationUrl);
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
    if (animationUrl) load();
  }, [animationUrl]);

  return (
    <div className="relative min-h-screen flex items-center py-20">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0745d5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left column: all copy + button */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {icon && <div className="inline-flex items-center gap-2 mb-6 text-[#0745d5]">{icon}</div>}
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 text-[#0745d5] uppercase">
                {title}
              </h1>
              {subtitle && (
                <p className="text-3xl md:text-4xl font-bold text-[#353535] mb-6 max-w-3xl">
                  {subtitle}
                </p>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#353535] leading-relaxed mb-8"
            >
              {description}
            </motion.p>

            {button && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <button
                  onClick={button.onClick}
                  className={
                    'inline-flex items-center px-8 py-6 text-lg rounded-full shadow-lg shadow-[#0745d5]/20 ' +
                    (button.className || '')
                  }
                >
                  {button.label}
                  {button.icon && <span className="ml-2">{button.icon}</span>}
                </button>
              </motion.div>
            )}
          </div>

          {/* Right column: animation */}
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
      </div>
    </div>
  );
};

export default ServiceHero;
