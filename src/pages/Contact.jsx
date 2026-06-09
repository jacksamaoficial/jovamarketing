
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import teamPhoto from '@/images/Team.png';
import alEcoworking    from '@/images/alianza-ecoworking.png';
import alJovaFruits    from '@/images/alianza-jova-fruits.png';
import alJovaPhone     from '@/images/alianza-jova-phone.png';
import alJovaTour      from '@/images/alianza-jova-tour.png';
import alJovaProyect   from '@/images/alianza-jova-proyect.png';
import alJovaMarketing from '@/images/alianza-jova-marketing.png';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in:      { opacity: 1, y: 0  },
  out:     { opacity: 0, y: -20 },
};
const pageTransition = { type: 'tween', ease: 'anticipate', duration: 0.5 };

const allies = [
  { src: alEcoworking,    alt: 'ECOworking'           },
  { src: alJovaFruits,    alt: 'Jova Fruits'          },
  { src: alJovaPhone,     alt: 'JOVAPhone'            },
  { src: alJovaTour,      alt: 'JOVATour'             },
  { src: alJovaProyect,   alt: 'JOVAProyect'         },
  { src: alJovaMarketing, alt: 'JOVAMarketing'        },
];

const Contact = () => {
  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
      <Helmet>
        <title>Contacto — JOVAMarketing</title>
        <meta name="description" content="Contacta con JOVAMarketing. Estamos en Lepe, Huelva. Escríbenos a info@grupojova.es o llámanos al 658 648 710." />
      </Helmet>

      <section className="bg-[#0C0D0D] text-white py-32 sm:py-40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* ── Columna izquierda ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-6xl md:text-8xl font-bold text-white uppercase mb-6 leading-tight">
                Conecta <span className="text-[#0745d5]">con nosotros</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-sm mb-16">
                ¡Construyamos algo extraordinario juntos!
              </p>

              {/* Datos de contacto */}
              <div className="space-y-6 mb-16">
                {[
                  { icon: <Mail className="w-5 h-5" />,  label: 'Email',    value: 'info@grupojova.es',  href: 'mailto:info@grupojova.es'  },
                  { icon: <Phone className="w-5 h-5" />, label: 'Teléfono', value: '658 648 710',         href: 'tel:+34658648710'           },
                  { icon: <MapPin className="w-5 h-5" />,label: 'Ubicación',value: 'Calle Real 41, Bajo Izq.\nLepe, Huelva · CP 21440', href: null },
                ].map(({ icon, label, value, href }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-1 p-2 rounded-lg bg-[#0745d5]/15 text-[#0745d5]">{icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-500 mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-lg text-gray-200 hover:text-[#0745d5] transition-colors whitespace-pre-line">
                          {value}
                        </a>
                      ) : (
                        <p className="text-lg text-gray-200 whitespace-pre-line">{value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── Columna derecha ── */}
            <div className="flex flex-col gap-10">

              {/* Imagen oficina */}
              <motion.div
                className="overflow-hidden rounded-2xl shadow-2xl shadow-[#0745d5]/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <img
                  className="w-full h-64 object-cover object-top"
                  alt="Equipo JOVAMarketing"
                  src={teamPhoto}
                />
              </motion.div>

              {/* Alianzas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <p className="uppercase text-xs tracking-widest text-gray-500 mb-5">Alianzas</p>
                <div className="grid grid-cols-3 gap-3">
                  {allies.map(({ src, alt }, i) => (
                    <motion.div
                      key={alt}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.8 + i * 0.07 }}
                      className="bg-white/10 rounded-xl p-4 flex items-center justify-center hover:bg-white/20 transition-colors aspect-video"
                    >
                      <img src={src} alt={alt} className="max-h-14 w-full object-contain opacity-80 hover:opacity-100 transition-opacity" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
export default Contact;
