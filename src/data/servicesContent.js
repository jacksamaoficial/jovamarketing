const servicesContent = {
  services: [
    {
      id: 'marketing-digital',
      title: 'Marketing Digital',
      icon: 'BarChart2',
      headline: 'Impulsamos tu crecimiento con estrategias digitales diseñadas para convertir.',
      copy: `No se trata solo de estar online, sino de generar impacto medible. Diseñamos
estrategias de marketing digital centradas en datos, adquisición y optimización
continua para transformar visitas en oportunidades reales de negocio.`,
      solutions: [
        'Estrategia digital 360º',
        'Planes de adquisición multicanal',
        'Gestión de campañas Paid Media (Google Ads, Meta, LinkedIn)',
        'Automatización de funnels de conversión',
        'Email marketing y nurturing',
        'CRO (Optimización de conversión)',
        'Estrategias de inbound marketing',
        'Growth marketing y experimentación'
      ],
      extras: [
        'Dashboard de resultados en tiempo real',
        'Casos de éxito destacados',
        'Animación de métricas creciendo (visual data motion)'
      ]
    },
    {
      id: 'seo-posicionamiento',
      title: 'SEO y Posicionamiento Web',
      icon: 'Search',
      headline: 'Haz que tus clientes te encuentren antes que a tu competencia.',
      copy: `El posicionamiento orgánico es una inversión estratégica a largo plazo.
Combinamos SEO técnico, contenido estratégico y análisis de intención de
búsqueda para atraer tráfico cualificado y sostenible.`,
      solutions: [
        'Auditoría SEO técnica completa',
        'Keyword research estratégico',
        'SEO On-Page y arquitectura web',
        'SEO técnico (Core Web Vitals, indexación, rendimiento)',
        'Estrategia de contenidos SEO',
        'Link building y autoridad de dominio',
        'SEO local e internacional',
        'Monitorización y reporting continuo'
      ],
      extras: [
        'Animación de ranking ascendente',
        'Comparativa antes/después',
        'Visualización de crecimiento orgánico'
      ]
    },
    {
      id: 'diseno-web',
      title: 'Diseño Web',
      icon: 'Pencil',
      headline: 'Diseñamos experiencias digitales que convierten.',
      copy: `Una web debe ser algo más que estética. Diseñamos interfaces orientadas a
negocio, optimizadas para conversión, velocidad y escalabilidad tecnológica.`,
      solutions: [
        'Diseño UX/UI estratégico',
        'Desarrollo web corporativo y landing pages',
        'Webs optimizadas para conversión (CRO-first)',
        'Diseño responsive avanzado',
        'Optimización de velocidad y rendimiento',
        'Integración con herramientas marketing',
        'Webs escalables y modulares',
        'Mantenimiento evolutivo'
      ],
      extras: [
        'Animaciones micro-interactivas',
        'Scroll storytelling',
        'Secciones dinámicas con cambio de contenido'
      ]
    },
    {
      id: 'integraciones-crm-hrm',
      title: 'Integraciones CRM y HRM',
      icon: 'Code',
      headline: 'Conecta tus herramientas y automatiza tus procesos clave.',
      copy: `Centralizamos la información de tu negocio conectando sistemas, equipos y datos.
Eliminamos procesos manuales y mejoramos la eficiencia operativa mediante
integraciones inteligentes.`,
      solutions: [
        'Integración CRM (HubSpot, Salesforce, etc.)',
        'Automatización de procesos comerciales',
        'Integraciones HRM y gestión de talento',
        'Sincronización entre plataformas',
        'Automatización de leads y seguimiento',
        'Workflows personalizados',
        'Integraciones API y middleware',
        'Automatización documental'
      ],
      extras: [
        'Animación tipo workflow (mapa de conexiones)',
        'Flujo visual de datos entre sistemas'
      ]
    },
    {
      id: 'automatizacion-agentes-ia',
      title: 'Automatización con Agentes IA',
      icon: 'Cpu',
      headline: 'Equipos digitales que trabajan por ti, 24/7.',
      copy: `Los agentes de inteligencia artificial permiten automatizar tareas complejas que
antes requerían intervención humana constante. Diseñamos sistemas capaces de
analizar información, tomar decisiones y ejecutar acciones dentro de tu
ecosistema digital, mejorando productividad y escalabilidad.`,
      solutions: [
        'Diseño e implementación de agentes IA personalizados',
        'Automatización de atención al cliente y soporte',
        'Agentes comerciales y cualificación automática de leads',
        'Generación y gestión automática de contenido',
        'Automatización de procesos internos',
        'Integración con CRM, ERP y herramientas marketing',
        'Sistemas multi-agente coordinados',
        'Automatizaciones inteligentes con aprendizaje continuo'
      ],
      useCases: [
        'Respuesta automática a leads y seguimiento comercial',
        'Generación de propuestas o informes automáticos',
        'Clasificación y priorización de oportunidades',
        'Asistentes internos para equipos de marketing y ventas',
        'Automatización operativa entre departamentos'
      ],
      extras: [
        'Animación visual de flujo de decisiones IA',
        'Simulación de conversación agente-usuario',
        'Visualización dinámica de tareas ejecutándose'
      ]
    },
    {
      id: 'branding',
      title: 'Branding',
      icon: 'Heart',
      headline: 'Construimos marcas que se recuerdan y se diferencian.',
      copy: `El branding define cómo te perciben antes incluso de hablar contigo. Creamos
identidades coherentes, estratégicas y alineadas con tu posicionamiento de
mercado.`,
      solutions: [
        'Estrategia de marca',
        'Naming y propuesta de valor',
        'Identidad visual corporativa',
        'Diseño de logotipo y sistema gráfico',
        'Brand guidelines completas',
        'Tono y narrativa de marca',
        'Diseño para entornos digitales',
        'Rebranding estratégico'
      ],
      extras: [
        'Animación de construcción del logo',
        'Showcase dinámico de aplicaciones de marca'
      ]
    },
    {
      id: 'analitica-bi',
      title: 'Analítica y Business Intelligence',
      icon: 'ShoppingCart',
      headline: 'Convierte datos en decisiones estratégicas.',
      copy: `Medir no es suficiente. Transformamos datos dispersos en información accionable
para optimizar marketing, ventas y operaciones.`,
      solutions: [
        'Implementación analítica avanzada',
        'GA4 y tracking server-side',
        'Dashboards personalizados BI',
        'Integración de fuentes de datos',
        'Modelos de atribución',
        'Análisis de rendimiento marketing',
        'Predicción y análisis de tendencias',
        'Reporting automatizado'
      ],
      extras: [
        'Dashboards interactivos animados',
        'Visualización dinámica de KPIs',
        'Indicadores en tiempo real'
      ]
    }
  ],
  home: {
    hero: {
      headline: 'Estrategia, tecnología e inteligencia artificial para hacer crecer tu negocio.',
      subheadline: `Diseñamos ecosistemas digitales completos que combinan marketing, diseño,
datos y automatización con agentes IA para atraer clientes, optimizar procesos y
escalar resultados.`,
      visuals: ['Animación cambio de texto H1', 'Fondo dinámico sutil / workflow animado'],
      ctas: {
        primary: 'Solicitar presupuesto',
        secondary: 'Agendar una llamada'
      },
      quickStats: ['+X proyectos realizados', '+X clientes activos']
    },
    sections: [
      { id: 'soluciones', title: 'Soluciones', headline: 'Unimos marketing, creatividad y tecnología en un solo equipo.' },
      { id: 'marketing-resultados', title: 'Marketing orientado a resultados', headline: 'No buscamos tráfico. Buscamos crecimiento.' },
      { id: 'diseno', title: 'Diseño Web que convierte', headline: 'Tu web debe vender incluso cuando no estás.' },
      { id: 'automatizacion', title: 'Automatización & Agentes IA', headline: 'Automatiza tareas. Escala decisiones.' },
      { id: 'seo', title: 'SEO y posicionamiento', headline: 'Visibilidad sostenible a largo plazo.' },
      { id: 'integraciones', title: 'Integraciones CRM & HRM', headline: 'Todo tu negocio conectado en un solo flujo.' },
      { id: 'branding', title: 'Branding', headline: 'Una marca clara vende mejor.' },
      { id: 'analitica', title: 'Analítica & Business Intelligence', headline: 'Decisiones basadas en datos, no en intuición.' }
    ],
    workMethod: {
      headline: 'Un proceso claro, resultados medibles.',
      steps: ['Diagnóstico estratégico', 'Diseño de solución personalizada', 'Implementación tecnológica', 'Optimización continua basada en datos']
    },
    finalCta: {
      headline: '¿Listo para llevar tu negocio al siguiente nivel?',
      copy: 'Si buscas un equipo que combine estrategia, creatividad y tecnología para generar resultados reales, hablemos.',
      primary: 'Solicitar presupuesto',
      secondary: 'Agendar una llamada de 30 minutos',
      reinforcement: 'Sin compromiso · Diagnóstico inicial incluido'
    }
  },
  ctaArchitecture: {
    hero: { primaryVisibleWithoutScroll: true },
    frequency: { strongEveryScreens: '1-1.5 pantallas', softEverySection: true },
    colors: { primary: 'var(--accent)', callOutline: 'var(--accent)' },
    sticky: { enabled: true, showAfterScrollPct: 25 }
  }
};

export default servicesContent;
