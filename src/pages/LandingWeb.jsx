import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Check, ArrowRight, Shield, Clock, Users, RefreshCw,
  Send, Mail, Video, ChevronRight, Star,
  Leaf, Rocket, ShoppingCart, Diamond,
  MessageCircle, ExternalLink,
} from 'lucide-react';

import imgMecanautic from '../images/portfolio/mecanautic.png';
import imgJoyeriaLuz from '../images/portfolio/joyeria-luz.png';
import imgGoPhone from '../images/portfolio/go-phone.png';
import imgCintaExposito from '../images/portfolio/cinta-exposito.png';
import imgGingerGold from '../images/portfolio/ginger-gold.png';
import imgSolucionesReales from '../images/portfolio/soluciones-reales.png';
import imgMarineDeck from '../images/portfolio/marine-deck.png';
import imgFresgilera from '../images/portfolio/fresgilera.png';
import imgAntares from '../images/portfolio/antares.png';

// ── Paleta de marca ──────────────────────────────────────────────────────
const C = {
  blue: '#1847F0', purple: '#534AB7', teal: '#0F6E56', amber: '#854F0B',
  bg: '#f4f6ff', border: '#d0d5f0',
  blueLight: '#E6F1FB', blueDark: '#0C447C',
  purpleLight: '#EEEDFE', purpleDark: '#3C3489',
  tealLight: '#E1F5EE', tealDark: '#085041',
  amberLight: '#FAEEDA', amberDark: '#633806',
};

// Contenedor centrado con max-width
const W = { maxWidth: 1200, margin: '0 auto', width: '100%' };

const fade = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.7, ease: 'easeOut' },
};

const input = {
  width: '100%', height: 42, border: `1.5px solid ${C.border}`, borderRadius: 10,
  padding: '0 14px', fontSize: 16, fontWeight: 400, color: '#222', outline: 'none', background: '#fff',
};

const chip = (active) => ({
  border: `1.5px solid ${active ? C.blue : C.border}`, borderRadius: 100, padding: '7px 15px',
  cursor: 'pointer', fontSize: 15, fontWeight: 700,
  color: active ? '#fff' : '#666', background: active ? C.blue : '#fff', transition: 'all .15s',
});

// ── Navbar ───────────────────────────────────────────────────────────────
function LandingNav({ onStart }) {
  return (
    <nav style={{ background: '#fff', borderBottom: `0.5px solid ${C.border}`, position: 'sticky', top: 0, zIndex: 40 }}>
      <div style={{ ...W, padding: '0 32px' }} className="flex items-center justify-between h-14">
        <span style={{ color: C.blue, fontWeight: 900, fontSize: 20, textDecoration: 'underline', textUnderlineOffset: 3, letterSpacing: -0.3 }}>
          JOVAMarketing
        </span>
        <div className="hidden md:flex gap-7">
          {[['#planes', 'Planes'], ['#portafolio', 'Portafolio'], ['#contacto', 'Contacto']].map(([href, label]) => (
            <a key={label} href={href}
              style={{ fontSize: 16, fontWeight: 700, color: '#444', textDecoration: 'none' }}
              className="hover:text-[#1847F0] transition-colors">{label}</a>
          ))}
        </div>
        <button onClick={onStart}
          style={{ background: C.blue, color: '#fff', fontSize: 15, fontWeight: 800, padding: '9px 20px', borderRadius: 100, border: 'none', cursor: 'pointer' }}>
          Comenzar →
        </button>
      </div>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────
function HeroSection({ onPlans, onPortfolio }) {
  return (
    <section style={{ background: C.bg, padding: '0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -60, right: '5%', width: 280, height: 280, background: C.purpleLight, borderRadius: '50%', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: -40, left: '2%', width: 200, height: 200, background: C.blueLight, borderRadius: '50%', zIndex: 0 }} />
      <div style={{ ...W, padding: '56px 32px 48px', position: 'relative', zIndex: 1 }}>
        <motion.div style={{ maxWidth: 620 }} {...fade}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: `0.5px solid #c7d0f5`, color: C.blue, fontSize: 14, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: 100, marginBottom: 22 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.blue, display: 'inline-block' }} />
            Agencia creativa · Diseño web profesional
          </div>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: -1.5, marginBottom: 18 }}>
            <span style={{ color: C.blue, display: 'block' }}>Tu web profesional</span>
            <span style={{ color: C.blue, display: 'block' }}>empieza por</span>
            <span style={{ color: C.purple, display: 'block' }}>solo 1€</span>
          </h1>
          <p style={{ fontSize: 18, color: '#555', fontWeight: 500, lineHeight: 1.7, marginBottom: 26, maxWidth: 500 }}>
            En JOVAMarketing estamos convencidos que la unión hace la fuerza, y tu empresa puede ser parte.
          </p>
          <div className="flex flex-wrap gap-2" style={{ marginBottom: 26 }}>
            {[
              ['Diseño profesional', C.tealLight, C.tealDark],
              ['SEO incluido', C.blueLight, C.blueDark],
              ['Soporte mensual', C.purpleLight, C.purpleDark],
              ['Sin letra pequeña', C.tealLight, C.tealDark],
            ].map(([label, bg, color]) => (
              <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 15, fontWeight: 700, padding: '6px 14px', borderRadius: 100, background: bg, color }}>
                <Check size={13} />{label}
              </span>
            ))}
          </div>
          {/* Price anchor */}
          <div className="inline-flex items-center flex-wrap" style={{ background: '#fff', border: `0.5px solid #c7d0f5`, borderRadius: 14, padding: '12px 16px', marginBottom: 28, gap: 0 }}>
            {[['Alta por solo', '1', ''], ['Planes desde', '99', '/mes'], ['Permanencia', '12 meses', '']].map(([lbl, val, sub], i) => (
              <React.Fragment key={lbl}>
                {i > 0 && <div style={{ width: 0.5, height: 40, background: '#e0e4f5', margin: '0 10px' }} className="sm:!mx-[18px]" />}
                <div>
                  <div className="text-[12px] sm:text-sm" style={{ fontWeight: 700, color: '#888', whiteSpace: 'nowrap' }}>{lbl}</div>
                  <div className={val === '12 meses' ? 'text-base sm:text-[17px]' : 'text-2xl sm:text-4xl'} style={{ fontWeight: 900, color: C.blue, lineHeight: 1, whiteSpace: 'nowrap' }}>
                    {val !== '12 meses' && <sup style={{ fontSize: 16, fontWeight: 700, verticalAlign: 'super' }}>€</sup>}
                    {val}{sub && <span style={{ fontSize: 15, fontWeight: 700, color: '#888' }}>{sub}</span>}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <button onClick={onPlans} style={{ background: C.blue, color: '#fff', fontSize: 17, fontWeight: 900, padding: '14px 30px', borderRadius: 100, border: 'none', cursor: 'pointer' }}>
              Ver mis planes →
            </button>
            <button onClick={onPortfolio} style={{ background: 'transparent', color: C.blue, fontSize: 16, fontWeight: 800, padding: '13px 24px', borderRadius: 100, border: `1.5px solid ${C.blue}`, cursor: 'pointer' }}>
              Ver proyectos realizados
            </button>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 700, color: '#666' }}>
              <Shield size={15} color={C.teal} />Garantía 30 días
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Barra de prueba social ───────────────────────────────────────────────
function SocialProofBar() {
  const avs = [
    { i: 'JM', bg: C.blueLight, c: C.blueDark }, { i: 'CR', bg: C.purpleLight, c: C.purpleDark },
    { i: 'LP', bg: C.tealLight, c: C.tealDark }, { i: 'AS', bg: C.amberLight, c: C.amberDark },
  ];
  return (
    <div style={{ background: '#fff', borderTop: `0.5px solid #e0e4f5` }}>
      <div style={{ ...W, padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex' }}>
            {avs.map((a, i) => (
              <div key={a.i} style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid #fff', fontSize: 12, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', background: a.bg, color: a.c, marginLeft: i === 0 ? 0 : -7 }}>{a.i}</div>
            ))}
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#444' }}><strong style={{ color: C.blue }}>+47 negocios</strong> ya tienen su web con nosotros</span>
        </div>
        <div style={{ width: 0.5, height: 28, background: '#e0e4f5' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: C.blue, lineHeight: 1 }}>72h</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 2 }}>tiempo medio de entrega</div>
        </div>
        <div style={{ width: 0.5, height: 28, background: '#e0e4f5' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: C.blue, lineHeight: 1 }}>4.9</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 2 }}>valoración media</div>
        </div>
        <div style={{ width: 0.5, height: 28, background: '#e0e4f5' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div style={{ display: 'flex', gap: 2 }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#666' }}>En Google Business</span>
        </div>
      </div>
    </div>
  );
}

// ── Planes ───────────────────────────────────────────────────────────────
const PLANS = [
  {
    id: 'starter', name: 'Starter', monthly: 99, annual: 83, color: '#185FA5',
    bg: C.blueLight, dark: C.blueDark, icon: Leaf,
    btn: { background: C.blueLight, color: C.blueDark, border: `1px solid #B5D4F4` },
    features: ['Hasta 5 páginas', 'Inicio, Servicios, Nosotros', 'Blog y Contacto', 'Integración RRSS', 'Formularios de contacto', 'SEO básico'],
    support: '30 min/mes de modificaciones',
  },
  {
    id: 'business', name: 'Business', monthly: 149, annual: 124, color: C.purple,
    bg: C.purpleLight, dark: C.purpleDark, icon: Rocket, featured: true,
    btn: { background: C.blue, color: '#fff' },
    features: ['Todo lo de Starter', 'Hasta 15 páginas', 'Blog avanzado', 'WhatsApp integrado', 'Google Maps + Business', 'Analytics + Search Console', 'Formularios avanzados'],
    support: '1 hora/mes de modificaciones',
  },
  {
    id: 'ecommerce', name: 'Ecommerce', monthly: 249, annual: 207, color: C.teal,
    bg: C.tealLight, dark: C.tealDark, icon: ShoppingCart,
    btn: { background: C.tealLight, color: C.tealDark, border: `1px solid #9FE1CB` },
    features: ['Todo lo de Business', 'Tienda online completa', 'Stripe · PayPal · Transferencia', 'Config. fiscal y envíos', 'Correos transaccionales', 'Políticas legales', 'Hasta 50 productos'],
    support: '2 horas/mes de modificaciones',
  },
  {
    id: 'ecompro', name: 'Ecommerce Pro', monthly: 399, annual: 332, color: C.amber,
    bg: C.amberLight, dark: C.amberDark, icon: Diamond,
    btn: { background: C.amberLight, color: C.amberDark, border: `1px solid #FAC775` },
    features: ['Todo lo de Ecommerce', 'Hasta 500 productos + variantes', 'Automatizaciones', 'Integración ERP', 'Integración Marketplaces', 'Recuperación de carritos', 'SEO Ecommerce avanzado'],
    support: '4 horas/mes de modificaciones',
  },
];

const FAQS = [
  { q: '¿Qué incluye el alta por 1€?', a: 'El pago de 1€ cubre el inicio del proyecto: reunión de briefing, diseño inicial y configuración. El resto es la cuota mensual según el plan elegido.' },
  { q: '¿Puedo cambiar de plan más adelante?', a: 'Sí. Puedes hacer upgrade en cualquier momento sin coste adicional de configuración. El cambio se aplica en la siguiente facturación.' },
  { q: '¿Qué pasa al terminar los 12 meses?', a: 'El contrato se renueva automáticamente en las mismas condiciones. Puedes cancelar con 30 días de antelación sin penalización.' },
  { q: '¿Quién se encarga del mantenimiento?', a: 'Nosotros. Actualizaciones, seguridad, copias de seguridad y resolución de incidencias están incluidas en todos los planes sin coste extra.' },
];

function PlansSection({ onContact }) {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="planes" style={{ background: '#fff' }}>
      <div style={{ ...W, padding: '56px 32px 52px' }}>
        <motion.div {...fade}>
          <Eyebrow>Planes y precios</Eyebrow>
          <SectionTitle sub={<><span style={{ color: C.purple }}>impulsa tu negocio</span></>}>Elige el plan que</SectionTitle>
          <p style={{ fontSize: 17, color: '#555', fontWeight: 500, lineHeight: 1.7, maxWidth: 520, marginBottom: 28 }}>
            Sin sorpresas, sin letra pequeña. Todo lo que necesitas para tener presencia online profesional desde el primer día.
          </p>
          {/* Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 36 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: annual ? '#aaa' : C.blue }}>Pago mensual</span>
            <div onClick={() => setAnnual(v => !v)}
              style={{ width: 44, height: 24, background: annual ? C.blue : '#e0e4f5', borderRadius: 100, cursor: 'pointer', position: 'relative', transition: 'background .2s', flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 3, left: annual ? 23 : 3, width: 18, height: 18, background: '#fff', borderRadius: '50%', transition: 'left .2s' }} />
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: annual ? C.blue : '#aaa' }}>Pago anual</span>
            {annual && <span style={{ background: C.tealLight, color: C.tealDark, fontSize: 14, fontWeight: 800, padding: '4px 12px', borderRadius: 100 }}>Ahorra 2 meses</span>}
          </div>
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {PLANS.map(plan => {
              const Icon = plan.icon;
              const price = annual ? plan.annual : plan.monthly;
              return (
                <div key={plan.id} style={{ background: '#fff', border: plan.featured ? `2px solid ${C.blue}` : `0.5px solid ${C.border}`, borderRadius: 16, padding: '24px 20px 22px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  {plan.featured && (
                    <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: C.blue, color: '#fff', fontSize: 13, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', padding: '4px 14px', borderRadius: 100, whiteSpace: 'nowrap' }}>
                      ⭐ Más popular
                    </div>
                  )}
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: plan.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <Icon size={19} color={plan.color} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: '.1em', textTransform: 'uppercase', color: plan.color, marginBottom: 8 }}>{plan.name}</div>
                  <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, color: plan.color, letterSpacing: -1 }}>
                    <sup style={{ fontSize: 18, fontWeight: 700, verticalAlign: 'super' }}>€</sup>{price}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#aaa', marginBottom: 5 }}>
                    / mes{annual && <span style={{ color: C.teal, fontWeight: 800 }}> · facturado anual</span>}
                  </div>
                  <div style={{ display: 'inline-block', fontSize: 13, fontWeight: 800, padding: '3px 10px', borderRadius: 100, background: plan.bg, color: plan.dark, marginBottom: 12 }}>Alta por solo 1€</div>
                  <hr style={{ border: 'none', borderTop: `0.5px solid #eef0f8`, margin: '10px 0' }} />
                  <ul style={{ listStyle: 'none', flex: 1, marginBottom: 14, padding: 0 }}>
                    {plan.features.map(f => (
                      <li key={f} style={{ fontSize: 15, color: '#444', fontWeight: 600, padding: '5px 0', display: 'flex', alignItems: 'flex-start', gap: 8, lineHeight: 1.4 }}>
                        <span style={{ width: 15, height: 15, borderRadius: '50%', background: plan.bg, color: plan.dark, fontSize: 11, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div style={{ borderRadius: 8, padding: '9px 12px', marginBottom: 14, fontSize: 14, fontWeight: 700, lineHeight: 1.45, background: plan.bg, color: plan.dark }}>
                    <strong style={{ display: 'block', fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.08em', opacity: .65, marginBottom: 2 }}>Soporte incluido</strong>
                    {plan.support}
                  </div>
                  <button onClick={onContact} style={{ ...plan.btn, display: 'block', width: '100%', padding: 11, borderRadius: 100, fontSize: 15, fontWeight: 900, textAlign: 'center', cursor: 'pointer', border: plan.btn.border || 'none' }}>
                    Empezar por 1€ →
                  </button>
                </div>
              );
            })}
          </div>
          {/* Garantía */}
          <div style={{ background: C.bg, border: `0.5px solid ${C.border}`, borderRadius: 12, padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
            <Shield size={24} color={C.teal} style={{ flexShrink: 0 }} />
            <div style={{ fontSize: 16, color: '#333', fontWeight: 600, lineHeight: 1.5 }}>
              <strong style={{ color: C.blue, fontWeight: 900 }}>Garantía de satisfacción 30 días.</strong> Si en el primer mes no estás satisfecho con tu web, te devolvemos el importe íntegro. Sin preguntas, sin burocracia.
            </div>
          </div>
          {/* FAQs */}
          <div style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.1em', color: '#888', marginBottom: 14 }}>Preguntas frecuentes</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map(faq => (
              <div key={faq.q} style={{ background: '#fff', border: `0.5px solid ${C.border}`, borderRadius: 12, padding: '16px 18px' }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.blue, marginBottom: 6 }}>{faq.q}</div>
                <div style={{ fontSize: 15, color: '#555', fontWeight: 500, lineHeight: 1.6 }}>{faq.a}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Portafolio ───────────────────────────────────────────────────────────
const PROJECTS = [
  { id: 1, sector: 'nautica', name: 'Mecanautic', desc: 'Distribuidor oficial Sea-Doo en Andalucía: venta de motos de agua, recambios y servicio técnico especializado.', plan: 'Business', image: imgMecanautic, url: 'https://www.mecanautic.es/', metrics: ['Web', 'SEO', '1€'], labels: ['responsive', 'local', 'alta inicial'], tag: 'Náutica', tagBg: C.blueLight, tagColor: C.blueDark },
  { id: 2, sector: 'comercio', name: 'Joyería Luz', desc: 'Joyería y relojería en Lepe con catálogo online, marcas premium y servicio de grabado personalizado.', plan: 'Business', image: imgJoyeriaLuz, url: 'https://joyerialuz.com/', metrics: ['Catálogo', 'Grabados', '1€'], labels: ['online', 'a medida', 'alta inicial'], tag: 'Joyería', tagBg: C.amberLight, tagColor: C.amberDark },
  { id: 3, sector: 'comercio', name: 'Go Phone', desc: 'Distribuidor autorizado Vodafone con tienda online de móviles, tarifas y soluciones de telefonía.', plan: 'Starter', image: imgGoPhone, url: 'https://go-phone.es/', metrics: ['Tienda', 'Tarifas', '1€'], labels: ['online', 'Vodafone', 'alta inicial'], tag: 'Telecomunicaciones', tagBg: C.purpleLight, tagColor: C.purpleDark },
  { id: 4, sector: 'servicios', name: 'Cinta Expósito Seguros', desc: 'Correduría de seguros en Lepe con asesoramiento personalizado en seguros de vida, hogar y decesos.', plan: 'Starter', image: imgCintaExposito, url: 'http://cintaexpositoseguros.com/', metrics: ['Seguros', 'Cita', '1€'], labels: ['vida y hogar', 'online', 'alta inicial'], tag: 'Seguros', tagBg: C.tealLight, tagColor: C.tealDark },
  { id: 5, sector: 'ecommerce', name: 'Ginger Gold', desc: 'Tienda online de joyería de acero bañada en oro: anillos, pendientes y pulseras con envíos a toda España.', plan: 'Ecommerce', image: imgGingerGold, url: 'https://joyeriagingergold.com/', metrics: ['Ecommerce', 'Pagos', '1€'], labels: ['joyería', 'online', 'alta inicial'], tag: 'Ecommerce', tagBg: '#FBEAF0', tagColor: '#72243E' },
  { id: 6, sector: 'automocion', name: 'Soluciones Reales', desc: 'Taller especializado en reprogramación ECU, pre-ITV y mecánica general en la provincia de Huelva.', plan: 'Business', image: imgSolucionesReales, url: 'http://solucionesreales.es/', metrics: ['Reserva', 'SEO', '1€'], labels: ['online', 'Huelva', 'alta inicial'], tag: 'Automoción', tagBg: C.amberLight, tagColor: C.amberDark },
  { id: 7, sector: 'nautica', name: 'Marine Deck', desc: 'Fabricante de tarimas náuticas de EVA a medida, con corte de precisión y diseños personalizados para embarcaciones.', plan: 'Business', image: imgMarineDeck, url: 'http://marinedeck.es/', metrics: ['Catálogo', 'Diseño', '1€'], labels: ['productos', 'a medida', 'alta inicial'], tag: 'Náutica', tagBg: C.blueLight, tagColor: C.blueDark },
  { id: 8, sector: 'agro', name: 'Fresgilera', desc: 'Productora y exportadora de arándanos, maracuyá y mandarinas desde Lepe, con cadena de frío garantizada.', plan: 'Business', image: imgFresgilera, url: 'https://www.fresgilera.com/', metrics: ['Web', 'Multi-', '1€'], labels: ['corporativa', 'idioma', 'alta inicial'], tag: 'Agroalimentario', tagBg: C.tealLight, tagColor: C.tealDark },
  { id: 9, sector: 'servicios', name: 'Antares Facility Services', desc: 'Soluciones integrales de seguridad, mantenimiento y limpieza para comunidades, polígonos y hoteles.', plan: 'Business', image: imgAntares, url: 'https://www.antares-grupo.es/es', metrics: ['10', 'B2B', '1€'], labels: ['servicios', 'corporativo', 'alta inicial'], tag: 'Servicios B2B', tagBg: C.purpleLight, tagColor: C.purpleDark },
];

const SECTORS = [
  { id: 'all', label: 'Todos' },
  { id: 'nautica', label: 'Náutica' },
  { id: 'comercio', label: 'Comercio local' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'ecommerce', label: 'Ecommerce' },
  { id: 'automocion', label: 'Automoción' },
  { id: 'agro', label: 'Agroalimentario' },
];

function PortfolioSection({ onContact }) {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.sector === active);

  return (
    <section id="portafolio" style={{ background: C.bg }}>
      <div style={{ ...W, padding: '56px 32px 52px' }}>
        <motion.div {...fade}>
          <Eyebrow>Portafolio</Eyebrow>
          <SectionTitle sub={<><span style={{ color: C.purple }}>negocios reales</span></>}>Resultados reales,</SectionTitle>
          <p style={{ fontSize: 17, color: '#555', fontWeight: 500, lineHeight: 1.7, maxWidth: 520, marginBottom: 28 }}>
            Cada web que lanzamos tiene un objetivo concreto: conseguirte clientes. Aquí algunos de los negocios que ya lo están logrando.
          </p>
          {/* Filtros */}
          <div className="flex flex-wrap gap-2 mb-8">
            {SECTORS.map(s => (
              <button key={s.id} onClick={() => setActive(s.id)}
                style={{ padding: '8px 18px', borderRadius: 100, fontSize: 15, fontWeight: 700, cursor: 'pointer', border: `1.5px solid ${active === s.id ? C.blue : C.border}`, background: active === s.id ? C.blue : '#fff', color: active === s.id ? '#fff' : '#666', transition: 'all .15s' }}>
                {s.label}
              </button>
            ))}
          </div>
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            <AnimatePresence mode="popLayout">
              {filtered.map(p => (
                <motion.div key={p.id} layout
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
                  style={{ background: '#fff', border: `0.5px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ height: 130, background: p.tagBg, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {p.image ? (
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    ) : (
                      <span style={{ fontSize: 46 }}>{p.emoji}</span>
                    )}
                  </div>
                  <div style={{ padding: '16px 18px' }}>
                    <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.08em', padding: '3px 10px', borderRadius: 100, background: p.tagBg, color: p.tagColor, marginBottom: 8 }}>{p.tag}</span>
                    <div style={{ fontSize: 17, fontWeight: 900, color: C.blue, marginBottom: 4 }}>{p.name}</div>
                    <div style={{ fontSize: 15, color: '#666', fontWeight: 500, lineHeight: 1.55, marginBottom: 12 }}>{p.desc}</div>
                    <div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: 12 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 800, background: C.blueLight, color: C.blueDark, padding: '3px 10px', borderRadius: 100 }}>
                        Plan {p.plan}
                      </div>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 800, color: C.purple, textDecoration: 'none' }}>
                          Ver web <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {p.metrics.map((m, i) => (
                        <div key={i} style={{ flex: 1, background: C.bg, borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
                          <div style={{ fontSize: 16, fontWeight: 900, color: [C.blue, C.purple, C.teal][i], lineHeight: 1 }}>{m}</div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: '#888', marginTop: 3 }}>{p.labels[i]}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {/* CTA */}
          <div style={{ background: C.blue, borderRadius: 16, padding: '30px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 900, color: '#fff', marginBottom: 6, lineHeight: 1.2 }}>¿Tu negocio podría ser el próximo caso de éxito?</h3>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,.75)', fontWeight: 500 }}>Alta por 1€ · Entrega en 48–72 h · Soporte incluido desde el primer día</p>
            </div>
            <button onClick={onContact} style={{ background: '#fff', color: C.blue, fontSize: 16, fontWeight: 900, padding: '12px 26px', borderRadius: 100, border: 'none', cursor: 'pointer', flexShrink: 0 }}>
              Empezar por 1€ →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Contacto ─────────────────────────────────────────────────────────────
const SECTOR_OPTS = ['Restauración', 'Salud', 'Comercio', 'Servicios', 'Ecommerce', 'Otro'];
const TRUST = [
  { icon: Users, bg: C.blueLight, c: C.blueDark, name: '+47 webs lanzadas', desc: 'Negocios reales en Andalucía y toda España' },
  { icon: Clock, bg: C.tealLight, c: C.tealDark, name: 'Entrega en 48–72 h', desc: 'Desde el briefing hasta tu web en vivo' },
  { icon: Star, bg: C.purpleLight, c: C.purpleDark, name: '4.9 en Google', desc: 'Valoración media de nuestros clientes' },
  { icon: RefreshCw, bg: C.amberLight, c: C.amberDark, name: 'Garantía 30 días', desc: 'Devolución completa si no estás satisfecho' },
];
const CHANNELS = [
  { icon: MessageCircle, name: 'WhatsApp directo', detail: '+34 658 648 710 · Resp. inmediata', href: 'https://wa.me/34658648710' },
  { icon: Mail, name: 'Email', detail: 'marketing@grupojova.es', href: 'mailto:marketing@grupojova.es' },
  { icon: Video, name: 'Videollamada', detail: 'Agenda una llamada gratuita de 20 min', href: 'https://calendly.com/grupojovalepe/30min' },
];
const RESP = [
  { label: 'Formulario web', val: '< 24 h', pct: 90, color: C.blue },
  { label: 'WhatsApp', val: 'Inmediato', pct: 100, color: C.teal },
  { label: 'Email', val: '< 12 h', pct: 75, color: C.blue },
];

function ContactSection() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', sector: '',
    plan: '', hasWeb: 'Empiezo desde cero', message: '',
    timeline: 'Lo antes posible', contactPref: 'Email', consent: true,
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const stepColors = (i) => {
    if (i < step) return { background: C.teal, color: '#fff' };
    if (i === step) return { background: C.blue, color: '#fff' };
    return { background: '#eef0f8', color: '#aaa' };
  };
  const labelColors = (i) => i < step ? C.teal : i === step ? C.blue : '#bbb';

  const handleSubmit = () => {
    setSending(true);
    setError('');
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        sector: form.sector,
        plan: form.plan,
        hasWeb: form.hasWeb,
        message: form.message,
        timeline: form.timeline,
        contactPref: form.contactPref,
      },
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
    )
      .then(() => setDone(true))
      .catch(() => setError('No se pudo enviar el formulario. Inténtalo de nuevo o escríbenos por WhatsApp.'))
      .finally(() => setSending(false));
  };

  return (
    <section id="contacto" style={{ background: '#fff' }}>
      <div style={{ ...W, padding: '56px 32px 52px' }}>
        <motion.div {...fade}>
          <Eyebrow>✉ Contacto</Eyebrow>
          <SectionTitle sub={<><span style={{ color: C.purple }}>te respondemos en 24 h</span></>}>Empieza hoy,</SectionTitle>
          <p style={{ fontSize: 17, color: '#555', fontWeight: 500, lineHeight: 1.7, maxWidth: 520, marginBottom: 36 }}>
            Cuéntanos tu negocio en 3 pasos y te preparamos una propuesta personalizada sin compromiso. Alta por 1€ — sin costes ocultos, sin letra pequeña.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
            {/* Formulario */}
            <div style={{ background: '#fff', border: `0.5px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
              {/* Progreso */}
              <div style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', borderBottom: `0.5px solid #eef0f8` }}>
                {['Tu negocio', 'Tu plan', 'Confirmación'].map((label, idx) => {
                  const i = idx + 1;
                  return (
                    <React.Fragment key={i}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', fontSize: 13, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all .2s', ...stepColors(i) }}>
                          {i < step ? '✓' : i}
                        </div>
                        <span style={{ fontSize: 15, fontWeight: 800, color: labelColors(i), transition: 'color .2s' }}>{label}</span>
                      </div>
                      {idx < 2 && <div style={{ width: 24, height: 1, background: '#e0e4f5', margin: '0 6px', flexShrink: 0 }} />}
                    </React.Fragment>
                  );
                })}
              </div>

              {!done ? (
                <div style={{ padding: '26px 24px' }}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.amberLight, borderRadius: 10, padding: '11px 14px', marginBottom: 18 }}>
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.amber, flexShrink: 0 }} />
                          <span style={{ fontSize: 15, fontWeight: 800, color: C.amberDark }}>Quedan 4 plazas disponibles este mes</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {[['Nombre', 'name', 'Tu nombre', 'text', true], ['Empresa / Negocio', 'company', 'Nombre de tu negocio', 'text', true], ['Email', 'email', 'tu@email.com', 'email', true], ['Teléfono', 'phone', '+34 600 000 000', 'tel', false]].map(([lbl, key, ph, type, req]) => (
                            <div key={key}>
                              <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 7 }}>
                                {lbl} {req && <span style={{ color: C.blue }}>*</span>}
                              </label>
                              <input value={form[key]} onChange={e => set(key, e.target.value)} placeholder={ph} type={type} style={input} />
                            </div>
                          ))}
                        </div>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>Sector de tu negocio</label>
                          <div className="flex flex-wrap gap-2">
                            {SECTOR_OPTS.map(s => (
                              <button key={s} onClick={() => set('sector', s)} style={chip(form.sector === s)}>{s}</button>
                            ))}
                          </div>
                        </div>
                        <button onClick={() => setStep(2)} style={{ background: C.blue, color: '#fff', fontSize: 16, fontWeight: 900, padding: '12px 24px', borderRadius: 100, border: 'none', cursor: 'pointer', width: '100%', marginTop: 6 }}>
                          Continuar → Paso 2 de 3
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>¿Qué plan te interesa? <span style={{ color: C.blue }}>*</span></label>
                          <div className="grid grid-cols-2 gap-2">
                            {PLANS.map(p => (
                              <div key={p.id} onClick={() => set('plan', p.name)}
                                style={{ border: `1.5px solid ${form.plan === p.name ? p.color : C.border}`, borderRadius: 10, padding: '12px 14px', cursor: 'pointer', background: form.plan === p.name ? p.bg : '#fff', transition: 'all .15s' }}>
                                <div style={{ fontSize: 15, fontWeight: 900, color: p.color }}>{p.name}</div>
                                <div style={{ fontSize: 14, fontWeight: 700, color: '#aaa', marginTop: 2 }}>€{p.monthly}/mes</div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>¿Tienes ya alguna web o dominio?</label>
                          <div className="flex flex-wrap gap-2">
                            {['Tengo web actual', 'Tengo dominio', 'Empiezo desde cero'].map(s => (
                              <button key={s} onClick={() => set('hasWeb', s)} style={chip(form.hasWeb === s)}>{s}</button>
                            ))}
                          </div>
                        </div>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>¿Qué necesitas que sepa tu equipo?</label>
                          <textarea value={form.message} onChange={e => set('message', e.target.value)} placeholder="Cuéntanos brevemente tu negocio y qué esperas de tu nueva web..."
                            style={{ width: '100%', height: 96, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '12px 14px', fontSize: 16, fontWeight: 400, color: '#222', outline: 'none', resize: 'none', lineHeight: 1.6 }} />
                        </div>
                        <div className="flex gap-3">
                          <button onClick={() => setStep(1)} style={{ background: 'transparent', color: '#888', fontSize: 15, fontWeight: 700, padding: '11px 18px', borderRadius: 100, border: `1.5px solid #e0e4f5`, cursor: 'pointer' }}>← Volver</button>
                          <button onClick={() => setStep(3)} style={{ background: C.blue, color: '#fff', fontSize: 16, fontWeight: 900, padding: '12px 24px', borderRadius: 100, border: 'none', cursor: 'pointer', flex: 1 }}>
                            Continuar → Paso 3 de 3
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.18 }}>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>¿Cuándo quieres empezar? <span style={{ color: C.blue }}>*</span></label>
                          <div className="flex flex-wrap gap-2">
                            {['Lo antes posible', 'Esta semana', 'Este mes', 'Estoy explorando'].map(s => (
                              <button key={s} onClick={() => set('timeline', s)} style={chip(form.timeline === s)}>{s}</button>
                            ))}
                          </div>
                        </div>
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#333', marginBottom: 8 }}>¿Cómo prefieres que te contactemos?</label>
                          <div className="flex flex-wrap gap-2">
                            {['Email', 'WhatsApp', 'Videollamada', 'Teléfono'].map(s => (
                              <button key={s} onClick={() => set('contactPref', s)} style={chip(form.contactPref === s)}>{s}</button>
                            ))}
                          </div>
                        </div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 16 }}>
                          <input type="checkbox" checked={form.consent} onChange={e => set('consent', e.target.checked)} style={{ width: 16, height: 16, accentColor: C.blue }} />
                          <span style={{ color: '#666', fontWeight: 600, fontSize: 15 }}>Acepto recibir información sobre los planes web de JOVAMarketing</span>
                        </label>
                        <div style={{ background: C.bg, borderRadius: 10, padding: '13px 16px', marginBottom: 18, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                          <Shield size={16} color={C.teal} style={{ flexShrink: 0, marginTop: 2 }} />
                          <div style={{ fontSize: 14, color: '#555', fontWeight: 500, lineHeight: 1.6 }}>
                            Tus datos están seguros. No compartimos tu información con terceros y solo la usamos para preparar tu propuesta.
                          </div>
                        </div>
                        {error && (
                          <div style={{ background: '#fdecec', color: '#c0392b', fontSize: 14, fontWeight: 700, padding: '10px 14px', borderRadius: 10, marginBottom: 14 }}>
                            {error}
                          </div>
                        )}
                        <div className="flex gap-3">
                          <button onClick={() => setStep(2)} style={{ background: 'transparent', color: '#888', fontSize: 15, fontWeight: 700, padding: '11px 18px', borderRadius: 100, border: `1.5px solid #e0e4f5`, cursor: 'pointer' }}>← Volver</button>
                          <button onClick={handleSubmit} disabled={sending}
                            style={{ background: C.teal, color: '#fff', fontSize: 16, fontWeight: 900, padding: '12px 24px', borderRadius: 100, border: 'none', cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.7 : 1, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
                            <Send size={15} />{sending ? 'Enviando...' : 'Enviar · Alta por 1€'}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '36px 24px', textAlign: 'center' }}>
                  <div style={{ width: 60, height: 60, borderRadius: '50%', background: C.tealLight, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <Check size={30} color={C.teal} />
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.blue, marginBottom: 8 }}>¡Recibido! Te contactamos hoy</div>
                  <div style={{ fontSize: 16, color: '#666', fontWeight: 500, lineHeight: 1.7, marginBottom: 22 }}>
                    Un miembro del equipo de JOVAMarketing se pondrá en contacto contigo en menos de 24 horas con tu propuesta personalizada.
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                    {[['⏱', 'Respuesta en menos de 24 h'], ['💶', 'Alta por solo 1€'], ['🛡️', 'Sin compromisos previos']].map(([icon, txt]) => (
                      <div key={txt} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: C.blueLight, color: C.blueDark, fontSize: 15, fontWeight: 800, padding: '7px 16px', borderRadius: 100 }}>
                        {icon} {txt}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-4">
              {/* Canales */}
              <div style={{ background: C.blue, borderRadius: 16, padding: '20px 20px' }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: 'rgba(255,255,255,.7)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '.08em' }}>También puedes contactarnos por</div>
                {CHANNELS.map((ch, i) => {
                  const Icon = ch.icon;
                  return (
                    <a key={ch.name} href={ch.href} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < CHANNELS.length - 1 ? '0.5px solid rgba(255,255,255,.1)' : 'none', cursor: 'pointer', textDecoration: 'none' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={17} color="#fff" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>{ch.name}</div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,.65)' }}>{ch.detail}</div>
                      </div>
                      <ChevronRight size={14} color="rgba(255,255,255,.4)" />
                    </a>
                  );
                })}
              </div>
              {/* Tiempos de respuesta */}
              <div style={{ background: '#fff', border: `0.5px solid ${C.border}`, borderRadius: 16, padding: '18px 20px' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#888', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 14 }}>Nuestros tiempos de respuesta</div>
                {RESP.map(r => (
                  <div key={r.label} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: '#444' }}>{r.label}</span>
                      <span style={{ fontSize: 15, fontWeight: 900, color: r.color }}>{r.val}</span>
                    </div>
                    <div style={{ height: 4, background: '#eef0f8', borderRadius: 2 }}>
                      <div style={{ height: 4, borderRadius: 2, background: r.color, width: `${r.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              {/* Trust */}
              <div style={{ background: '#fff', border: `0.5px solid ${C.border}`, borderRadius: 16, padding: '18px 20px' }}>
                <div style={{ fontSize: 15, fontWeight: 900, color: C.blue, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Shield size={15} color={C.teal} />Por qué confiar en nosotros
                </div>
                {TRUST.map((t, i) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.name} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 0', borderBottom: i < TRUST.length - 1 ? `0.5px solid #f0f2fa` : 'none' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={17} color={t.c} />
                      </div>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 800, color: '#222', marginBottom: 2 }}>{t.name}</div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: '#888', lineHeight: 1.45 }}>{t.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── CTA flotante ─────────────────────────────────────────────────────────
function FloatingCTA({ onClick }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handle = () => setVisible(window.scrollY / window.innerHeight * 100 > 25);
    window.addEventListener('scroll', handle, { passive: true });
    handle();
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div key="fcta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="hidden sm:block fixed right-6 bottom-6 z-50">
          <button onClick={onClick}
            style={{ background: C.blue, color: '#fff', fontSize: 16, fontWeight: 900, padding: '13px 24px', borderRadius: 100, border: 'none', cursor: 'pointer', boxShadow: `0 4px 24px ${C.blue}55`, display: 'flex', alignItems: 'center', gap: 7 }}>
            Empezar por 1€ <ArrowRight size={17} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────
function Eyebrow({ children }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: `0.5px solid #c7d0f5`, color: C.blue, fontSize: 14, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: 100, marginBottom: 16 }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 900, color: C.blue, lineHeight: 1.12, letterSpacing: -0.8, marginBottom: 10 }}>
      {children}<br />{sub}
    </h2>
  );
}

// ── Página principal ──────────────────────────────────────────────────────
export default function LandingWeb() {
  const contactRef = useRef(null);
  const plansRef = useRef(null);
  const portfolioRef = useRef(null);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Helmet>
        <title>Tu web profesional por 1€ de alta · JOVAMarketing</title>
        <meta name="description" content="Diseñamos, lanzamos y mantenemos tu sitio web profesional por solo 1€ de alta. SEO, soporte mensual y todo incluido. Sin costes ocultos." />
      </Helmet>
      <div className="min-h-screen bg-white overflow-x-hidden">
        <LandingNav onStart={() => scrollTo(contactRef)} />
        <HeroSection onPlans={() => scrollTo(plansRef)} onPortfolio={() => scrollTo(portfolioRef)} />
        <SocialProofBar />
        <div ref={plansRef}><PlansSection onContact={() => scrollTo(contactRef)} /></div>
        <div ref={portfolioRef}><PortfolioSection onContact={() => scrollTo(contactRef)} /></div>
        <div ref={contactRef}><ContactSection /></div>
        <FloatingCTA onClick={() => scrollTo(contactRef)} />
      </div>
    </>
  );
}
