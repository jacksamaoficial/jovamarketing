import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, Wrench } from 'lucide-react';
import ServiceHero from '@/components/ServiceHero';
import CTA from '@/components/CTA';
import SectionAnimator from '@/components/SectionAnimator';
import gearsAnim from '@/animations/Data_protection_isometric.lottie?url';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Lite',
    price: '99',
    tagline: 'Para negocios con presencia web básica que necesitan estabilidad.',
    highlight: false,
    badge: null,
    services: [
      'Mantenimiento técnico mensual (CMS, plugins, temas)',
      'Backups semanales automáticos',
      'Monitorización de disponibilidad 24/7',
      'Renovación y gestión de SSL',
      'Corrección de errores menores (hasta 1h/mes)',
      'Informe mensual de estado web',
      'Soporte por email — respuesta en 48h',
    ],
  },
  {
    name: 'Startup',
    price: '299',
    tagline: 'Para empresas en crecimiento que usan la web como herramienta activa.',
    highlight: true,
    badge: 'Más popular',
    services: [
      'Todo lo incluido en Lite',
      'Actualizaciones de contenido (hasta 4h/mes)',
      'Optimización de velocidad y Core Web Vitals',
      'Auditoría SEO técnica trimestral',
      'Configuración y mantenimiento GA4',
      'Informe mensual con métricas de rendimiento y tráfico',
      'Integración básica con una herramienta de marketing',
      'Soporte por email + chat — respuesta en 24h',
    ],
  },
  {
    name: 'Business',
    price: '599',
    tagline: 'Para empresas que usan la web como canal principal de captación.',
    highlight: false,
    badge: null,
    services: [
      'Todo lo incluido en Startup',
      'Actualizaciones de contenido (hasta 10h/mes)',
      'Gestión completa de hosting y dominio',
      'CRO: revisión trimestral de conversión',
      'Monitorización SEO continua + seguimiento de posiciones',
      'Dashboard BI personalizado con integración de datos',
      'Mantenimiento de CRM (HubSpot, Salesforce u otro)',
      'Automatización de al menos un flujo de captación',
      'Consultoría estratégica mensual (videollamada 1h)',
      'Soporte prioritario — respuesta en 4h laborables',
    ],
  },
];

const faqs = [
  {
    question: '¿Qué pasa si necesito más horas de las incluidas en mi plan?',
    answer:
      'Las horas adicionales se facturan a €75/h para los planes Lite y Startup, y a €65/h para Business. Te avisamos antes de superar el límite para que puedas decidir.',
  },
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Sí. Puedes hacer upgrade en cualquier momento y el cambio se aplica en el siguiente ciclo de facturación. Para downgrades, aplicamos el nuevo plan al mes siguiente.',
  },
  {
    question: '¿Sobre qué CMS o tecnologías trabajáis?',
    answer:
      'Trabajamos con WordPress, Webflow, Shopify, Next.js, y sitios custom en React o Vue. Si tienes una tecnología diferente, consúltanos antes de contratar.',
  },
  {
    question: '¿Los informes mensuales incluyen recomendaciones?',
    answer:
      'En Lite el informe es de estado técnico básico. En Startup y Business los informes incluyen análisis de rendimiento, interpretación de métricas y recomendaciones de mejora accionables.',
  },
  {
    question: '¿Qué significa "soporte prioritario" en el plan Business?',
    answer:
      'Respuesta garantizada en menos de 4 horas laborables por cualquier canal (email, chat o teléfono), más una videollamada mensual de 1 hora para revisar estado y estrategia.',
  },
  {
    question: '¿Hay permanencia mínima?',
    answer:
      'El contrato mínimo es de 3 meses. A partir del cuarto mes puedes cancelar con 30 días de aviso. No cobramos penalización por cancelación.',
  },
  {
    question: '¿El plan incluye desarrollo de nuevas funcionalidades?',
    answer:
      'Los planes cubren mantenimiento, actualizaciones de contenido y correcciones. El desarrollo de nuevas funcionalidades (diseño de páginas nuevas, integraciones complejas, etc.) se presupuesta aparte como proyecto.',
  },
];

const FaqItem = ({ question, answer, isOpen, onToggle }) => (
  <div className="border-b border-[#0745d5]/15">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between py-5 text-left gap-4 group"
    >
      <span className="text-lg font-semibold text-[#353535] group-hover:text-[#0745d5] transition-colors">
        {question}
      </span>
      <ChevronDown
        className={`shrink-0 w-5 h-5 text-[#0745d5] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="pb-5 text-[#353535]/80 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const SoporteWeb = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-white pt-20">
      {/* ── HERO ── */}
      <ServiceHero
        icon={<Wrench size={32} />}
        title="Soporte Web"
        subtitle="Tu web siempre activa, rápida y evolucionando."
        description="Nos encargamos del mantenimiento técnico, el rendimiento y la evolución continua de tu sitio web para que tú te centres en hacer crecer tu negocio. Elige el plan que mejor se adapta a tu etapa."
        animationUrl={gearsAnim}
        button={{
          label: 'Ver los planes',
          icon: <ArrowRight className="ml-2" />,
          onClick: () => document.getElementById('planes')?.scrollIntoView({ behavior: 'smooth' }),
          className: 'bg-[#0745d5] text-white hover:bg-[#0745d5]/90',
        }}
      />

      {/* ── PLANES ── */}
      <section id="planes" className="py-24 bg-gradient-to-b from-white to-[#0745d5]/5">
        <div className="container mx-auto px-6">
          <SectionAnimator>
            <p className="text-center text-sm font-semibold tracking-widest text-[#0745d5] uppercase mb-3">
              Planes de mantenimiento
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-center text-[#353535] mb-4 uppercase">
              Elige tu plan de <span className="text-[#0745d5]">soporte web</span>
            </h2>
            <p className="text-center text-[#353535]/70 max-w-2xl mx-auto mb-16">
              Todos los planes incluyen mantenimiento técnico base. Cuanto más creces, más crece tu soporte.
            </p>
          </SectionAnimator>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative rounded-2xl p-8 flex flex-col gap-6 ${
                  plan.highlight
                    ? 'bg-[#0745d5] text-white shadow-2xl shadow-[#0745d5]/30 scale-105'
                    : 'bg-white border border-[#0745d5]/15 shadow-lg'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#0745d5] text-xs font-bold px-4 py-1.5 rounded-full shadow-md border border-[#0745d5]/20 whitespace-nowrap">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3
                    className={`text-2xl font-black uppercase mb-1 ${
                      plan.highlight ? 'text-white' : 'text-[#0745d5]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm leading-snug ${
                      plan.highlight ? 'text-white/80' : 'text-[#353535]/60'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                </div>

                <div className="flex items-end gap-1">
                  <span
                    className={`text-5xl font-black ${
                      plan.highlight ? 'text-white' : 'text-[#353535]'
                    }`}
                  >
                    €{plan.price}
                  </span>
                  <span
                    className={`text-base mb-2 ${
                      plan.highlight ? 'text-white/70' : 'text-[#353535]/50'
                    }`}
                  >
                    /mes
                  </span>
                </div>

                <ul className="flex flex-col gap-3 flex-1">
                  {plan.services.map((service, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check
                        className={`shrink-0 mt-0.5 w-4 h-4 ${
                          plan.highlight ? 'text-white' : 'text-[#0745d5]'
                        }`}
                      />
                      <span
                        className={`text-sm leading-snug ${
                          plan.highlight ? 'text-white/90' : 'text-[#353535]/80'
                        }`}
                      >
                        {service}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => navigate('/contact')}
                  className={`w-full rounded-full font-bold py-6 mt-2 ${
                    plan.highlight
                      ? 'bg-white text-[#0745d5] hover:bg-white/90'
                      : 'bg-[#0745d5] text-white hover:bg-[#0745d5]/90'
                  }`}
                >
                  Contratar {plan.name}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>

          <SectionAnimator className="mt-10 text-center">
            <p className="text-sm text-[#353535]/50">
              ¿Necesitas algo a medida?{' '}
              <button
                onClick={() => navigate('/contact')}
                className="text-[#0745d5] font-semibold hover:underline"
              >
                Hablemos de un plan personalizado →
              </button>
            </p>
          </SectionAnimator>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionAnimator>
            <p className="text-center text-sm font-semibold tracking-widest text-[#0745d5] uppercase mb-3">
              Preguntas frecuentes
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-center text-[#353535] mb-12 uppercase">
              Todo lo que necesitas <span className="text-[#0745d5]">saber</span>
            </h2>
          </SectionAnimator>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-t border-[#0745d5]/15"
          >
            {faqs.map((faq, i) => (
              <FaqItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTA />
    </div>
  );
};

export default SoporteWeb;
