import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import avatarPlaceholder from '@/images/avatar-placeholder.svg';

const testimonials = [
  {
    id: 1,
    name: 'Adrián Vaz',
    role: 'Fundador, Podólogo Adrián Vaz.',
    content: 'Colaborar con esta agencia transformó nuestra marca por completo. Su enfoque estratégico y ejecución creativa superaron toda expectativa, impulsando nuestro crecimiento y compromiso.',
    avatar: avatarPlaceholder,
  },
  {
    id: 2,
    name: 'Sofía Méndez',
    role: 'Directora, Amar Boutique.',
    content: 'Gracias a su rediseño web y estrategia de branding, Amar Boutique proyecta ahora una imagen de lujo. Hemos visto un incremento notable en el tráfico y las ventas online.',
    avatar: avatarPlaceholder,
  },
  {
    id: 3,
    name: 'Ricardo Gómez',
    role: 'Socio, Grupo Antares.',
    content: 'Su dominio del análisis de datos y SEO ha sido clave para nuestra expansión. Lograron posicionarnos en los primeros resultados, multiplicando nuestros leads mensuales significativamente.',
    avatar: avatarPlaceholder,
  },
  {
    id: 4,
    name: 'Javier López',
    role: 'CEO, Go-Phone.',
    content: 'La integración del CRM y las automatizaciones con IA optimizaron nuestra atención al cliente. Ahora somos mucho más eficientes y no perdemos ni una sola oportunidad de venta.',
    avatar: avatarPlaceholder,
  },
  {
    id: 5,
    name: 'Elena Martínez',
    role: 'Gerente, La Gestión.',
    content: 'Expertos en marketing digital que entienden el negocio. Su gestión integral nos permitió delegar con confianza y ver resultados tangibles en un tiempo récord de implementación.',
    avatar: avatarPlaceholder,
  },
  {
    id: 6,
    name: 'Marcos Ruiz',
    role: 'Director, Marine Deck.',
    content: 'Un equipo excepcional que elevó nuestra presencia digital. El análisis detallado que realizan nos permite tomar decisiones basadas en datos reales y no en simples suposiciones.',
    avatar: avatarPlaceholder,
  },
  {
    id: 7,
    name: 'Lucía Fernández',
    role: 'Propietaria, Joyería Luz.',
    content: 'La nueva identidad visual y la estrategia de posicionamiento capturaron la esencia de nuestra joyería. Su trabajo refleja profesionalismo, elegancia y una atención al detalle impecable.',
    avatar: avatarPlaceholder,
  },
  {
    id: 8,
    name: 'Valeria Sanz',
    role: 'Fundadora, Joyería Vanda.',
    content: 'Implementar automatizaciones con IA cambió nuestra dinámica de trabajo. La agencia no solo ofrece servicios, ofrece soluciones tecnológicas que realmente impulsan la rentabilidad del negocio.',
    avatar: avatarPlaceholder,
  },
  {
    id: 9,
    name: 'Tomás Herrera',
    role: 'Director Técnico, Mecanautic.',
    content: 'Su capacidad para integrar sistemas complejos y mejorar nuestro SEO técnico fue impresionante. Son, sin duda, el aliado estratégico que necesitábamos para nuestra transformación digital.',
    avatar: avatarPlaceholder,
  },
  {
    id: 10,
    name: 'Carmen Ríos',
    role: 'CEO, Crazy Mary Shop.',
    content: 'Creatividad y estrategia en perfecto equilibrio. Lograron que Crazy Mary Shop destaque en un mercado saturado gracias a una campaña de marketing digital brillante y efectiva.',
    avatar: avatarPlaceholder,
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 768) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };
    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(sectionEl);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isInView) return undefined;

    const interval = window.setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = testimonials.length - itemsPerPage;
        const nextIndex = prevIndex >= maxIndex ? 0 : prevIndex + 1;

        if (scrollContainerRef.current) {
          const card = scrollContainerRef.current.children[nextIndex];
          if (card) {
            scrollContainerRef.current.scrollTo({
              left: card.offsetLeft,
              behavior: 'smooth',
            });
          }
        }

        return nextIndex;
      });
    }, 4500);

    return () => window.clearInterval(interval);
  }, [itemsPerPage, isPaused, isInView]);

  const canScrollLeft = currentIndex > 0;
  const canScrollRight = currentIndex < testimonials.length - itemsPerPage;

  const scroll = (direction) => {
    let newIndex = currentIndex;
    if (direction === 'left' && canScrollLeft) {
      newIndex = Math.max(0, currentIndex - 1);
    } else if (direction === 'right' && canScrollRight) {
      newIndex = Math.min(testimonials.length - itemsPerPage, currentIndex + 1);
    }

    if (newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
      if (scrollContainerRef.current) {
        const card = scrollContainerRef.current.children[newIndex];
        if(card) {
          scrollContainerRef.current.scrollTo({
            left: card.offsetLeft,
            behavior: 'smooth'
          });
        }
      }
    }
  };

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 bg-[#0C0D0D] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight uppercase max-w-lg">
            Testimonios de <span className="text-[#0745d5]">Clientes</span>
          </h2>
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="p-3 rounded-full bg-[#1E1E2A] border border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Desplazar a la izquierda"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="p-3 rounded-full bg-[#1E1E2A] border border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Desplazar a la derecha"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          // Removed -mx-6 and adjusted card width for proper alignment with px-6 on parent
          className="flex flex-nowrap gap-8 pb-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              // Adjusting width to be responsive to the parent's padding
              className="flex-shrink-0 w-[calc(100%-48px)] md:w-[calc(50%-16px)] snap-start"
            >
              <div className="bg-[#1E1E2A] p-8 rounded-2xl h-full flex flex-col border border-white/10">
                <div className="flex items-center mb-6">
                  <img className="w-12 h-12 rounded-full mr-4 object-cover" alt={testimonial.name} src={testimonial.avatar} />
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end md:hidden">
          <div className="flex gap-4">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="p-3 rounded-full bg-[#1E1E2A] border border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-50"
              aria-label="Desplazar a la izquierda"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="p-3 rounded-full bg-[#1E1E2A] border border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-50"
              aria-label="Desplazar a la derecha"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;