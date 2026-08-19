import { useState, useRef, useEffect } from "react";
import {
  Globe,
  Palette,
  Video,
  Clapperboard,
  Mail,
  Megaphone,
  PenLine,
  Rocket,
  Box,
  ShoppingCart,
  CreditCard,
  BookOpen,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";
import { ServiceModal, type ServiceDetail } from "./service-modal";

import imgWebsite from "@/assets/service-website.png";
import imgBranding from "@/assets/service-branding.png";
import imgVideo from "@/assets/service-video.png";
import imgAnimation from "@/assets/service-animation.png";
import imgEmail from "@/assets/service-email.png";
import imgPaidMedia from "@/assets/service-paidmedia.png";
import imgCopywriting from "@/assets/service-copywriting.png";
import imgCampaigns from "@/assets/service-campaigns.png";
import imgRenders from "@/assets/service-renders.png";
import imgEcommerce from "@/assets/service-ecommerce.png";
import imgPayments from "@/assets/service-payments.png";
import imgBlog from "@/assets/service-blog.png";

const services: ServiceDetail[] = [
  {
    icon: Globe,
    title: "Sitio Web",
    desc: "Sitios rápidos, escalables y medibles, construidos para convertir.",
    fullDescription:
      "Diseñamos y desarrollamos sitios web a medida con tecnología de vanguardia. Cada proyecto se optimiza para velocidad, SEO y conversión, asegurando que tu presencia digital trabaje como tu mejor vendedor las 24 horas del día.",
    features: [
      "Diseño UI/UX personalizado",
      "Desarrollo responsive",
      "Optimización SEO técnico",
      "Integración con CMS",
      "Analítica y métricas",
      "Hosting y soporte continuo",
    ],
    images: [imgWebsite],
  },
  {
    icon: Palette,
    title: "Branding / Rebranding",
    desc: "Creamos o renovamos tu identidad de marca para que conecte desde el primer segundo.",
    fullDescription:
      "Ya sea que estés comenzando desde cero o que tu marca necesite una renovación estratégica, diseñamos identidades visuales que comunican confianza y personalidad. Analizamos tu posicionamiento actual, tu competencia y tu audiencia para construir — o reconstruir — una marca coherente, memorable y lista para escalar.",
    features: [
      "Creación de logo y sistema visual",
      "Rediseño y actualización de marca",
      "Paleta de colores y tipografía",
      "Manual de marca completo",
      "Papelería corporativa",
      "Guías de aplicación digital",
    ],
    images: [imgBranding],
  },
  {
    icon: Video,
    title: "Video",
    desc: "Piezas audiovisuales que cuentan tu producto con claridad y ritmo.",
    fullDescription:
      "Producimos contenido audiovisual de alta calidad que captura la esencia de tu marca. Desde videos corporativos hasta contenido para redes sociales, cada pieza está diseñada para generar impacto y engagement.",
    features: [
      "Videos corporativos",
      "Contenido para redes sociales",
      "Testimoniales de clientes",
      "Product demos",
      "Edición y post-producción",
      "Color grading profesional",
    ],
    images: [imgVideo],
  },
  {
    icon: Clapperboard,
    title: "Animación",
    desc: "Movimiento con intención: microinteracciones y motion de marca.",
    fullDescription:
      "Damos vida a tu marca a través del movimiento. Creamos animaciones que van desde microinteracciones en tu interfaz hasta motion graphics completos que elevan la percepción de tu producto a nivel premium.",
    features: [
      "Motion graphics",
      "Micro-interacciones UI",
      "Animaciones de marca",
      "Explainer videos animados",
      "Lottie & web animations",
      "Storyboarding creativo",
    ],
    images: [imgAnimation],
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Flujos automatizados que nutren y reactivan a tu audiencia.",
    fullDescription:
      "Diseñamos estrategias de email marketing que convierten suscriptores en clientes leales. Automatizamos flujos de nutrición, campañas de reactivación y secuencias de ventas que trabajan mientras tú descansas.",
    features: [
      "Diseño de templates",
      "Automatización de flujos",
      "Segmentación avanzada",
      "A/B testing de campañas",
      "Reportes de rendimiento",
      "Integración con e-commerce",
    ],
    images: [imgEmail],
  },
  {
    icon: Megaphone,
    title: "Publicidad Digital",
    desc: "Campañas de pago optimizadas por datos, no por corazonadas.",
    fullDescription:
      "Gestionamos tus campañas publicitarias con un enfoque 100% data-driven. Optimizamos cada centavo invertido en Google Ads, Meta Ads y otras plataformas para maximizar tu retorno de inversión.",
    features: [
      "Google Ads & Search",
      "Meta Ads (Facebook & IG)",
      "LinkedIn & TikTok Ads",
      "Remarketing avanzado",
      "Optimización de CPA",
      "Reportes de ROI detallados",
    ],
    images: [imgPaidMedia],
  },
  {
    icon: PenLine,
    title: "Redacción Publicitaria",
    desc: "Mensajes precisos que conectan y empujan a la decisión.",
    fullDescription:
      "Escribimos textos que venden. Desde headlines que capturan atención hasta copy de ventas que convierte, cada palabra está elegida estratégicamente para conectar con tu audiencia y moverla a la acción.",
    features: [
      "Copy para páginas web y ventas",
      "Contenido para redes sociales",
      "Secuencias de email",
      "Guiones para video",
      "Textos para anuncios",
      "Estrategia de contenido",
    ],
    images: [imgCopywriting],
  },
  {
    icon: Rocket,
    title: "Campañas",
    desc: "Estrategias integrales de lanzamiento con objetivos claros.",
    fullDescription:
      "Planificamos y ejecutamos campañas de marketing integrales que coordinan todos los canales. Desde la estrategia hasta la ejecución, nos aseguramos de que cada pieza del rompecabezas encaje perfectamente.",
    features: [
      "Estrategia multicanal",
      "Planificación de lanzamientos",
      "Coordinación de equipos",
      "Calendar editorial",
      "KPIs y seguimiento",
      "Optimización en tiempo real",
    ],
    images: [imgCampaigns],
  },
  {
    icon: Box,
    title: "Renders de Productos",
    desc: "Visualizaciones 3D fotorrealistas que elevan la percepción de tu producto.",
    fullDescription:
      "Creamos renders 3D de alta calidad que presentan tus productos de forma impecable, sin necesidad de sesiones fotográficas costosas. Ideales para e-commerce, catálogos, redes sociales y presentaciones a inversionistas. Cada render se produce con iluminación profesional, materiales realistas y ángulos estratégicos.",
    features: [
      "Modelado 3D de producto",
      "Iluminación y materiales realistas",
      "Múltiples ángulos y escenas",
      "Renders para e-commerce",
      "Animaciones de producto",
      "Archivos en alta resolución",
    ],
    images: [imgRenders],
  },
  {
    icon: ShoppingCart,
    title: "Tiendas en Línea",
    desc: "E-commerce completo diseñado para vender desde el primer día.",
    fullDescription:
      "Diseñamos y desarrollamos tiendas en línea completas, optimizadas para conversión y preparadas para escalar. Desde el catálogo de productos hasta el checkout, cada detalle está pensado para ofrecer una experiencia de compra fluida que convierte visitantes en clientes recurrentes.",
    features: [
      "Diseño de tienda personalizado",
      "Catálogo y gestión de productos",
      "Carrito y checkout optimizado",
      "Integración con pasarelas de pago",
      "Gestión de inventario",
      "Analítica de ventas",
    ],
    images: [imgEcommerce],
  },
  {
    icon: CreditCard,
    title: "Pasarelas de Pago",
    desc: "Soluciones de pago seguras y personalizadas para tu negocio.",
    fullDescription:
      "Integramos y personalizamos pasarelas de pago que se adaptan a las necesidades de tu negocio. Desde Stripe y PayPal hasta soluciones locales como Conekta u OpenPay, configuramos flujos de pago seguros, con soporte para suscripciones, pagos recurrentes y múltiples divisas.",
    features: [
      "Integración de pasarelas (Stripe, PayPal, Conekta)",
      "Checkout personalizado",
      "Pagos recurrentes y suscripciones",
      "Facturación automática",
      "Seguridad PCI DSS",
      "Dashboard de transacciones",
    ],
    images: [imgPayments],
  },
  {
    icon: BookOpen,
    title: "Blogs Web",
    desc: "Blogs profesionales que posicionan tu marca como referente.",
    fullDescription:
      "Diseñamos y desarrollamos blogs web optimizados para SEO que posicionan tu marca como autoridad en tu industria. Con sistemas de gestión de contenido intuitivos, tu equipo podrá publicar y administrar artículos sin depender de un desarrollador.",
    features: [
      "Diseño editorial personalizado",
      "CMS fácil de usar",
      "Optimización SEO avanzada",
      "Categorías y etiquetas",
      "Integración con redes sociales",
      "Analítica de contenido",
    ],
    images: [imgBlog],
  },
];

function ServiceCardItem({
  service,
  index,
  onClick,
}: {
  service: ServiceDetail;
  index: number;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktopPointer() || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y, active: true });

    if (imgRef.current) {
      const moveX = (e.clientX - rect.left - rect.width / 2) * 0.04;
      const moveY = (e.clientY - rect.top - rect.height / 2) * 0.04;
      imgRef.current.style.transform = `scale(1.04) translate3d(${moveX}px, ${moveY}px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1) translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={cardRef}
      data-index={index}
      className="service-card-reveal h-full opacity-0 will-change-transform"
    >
      <button
        type="button"
        className="w-full text-left h-full group"
        onClick={onClick}
        data-cursor-hover
        aria-label={`Ver detalles de ${service.title}`}
      >
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
        >
          {/* Reactive Spotlight Glow behind card */}
          {mousePos.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(220px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 122, 0, 0.18), transparent 70%)`,
              }}
            />
          )}

          {/* Diagonal Masked Image Layer */}
          {service.images && service.images[0] && (
            <div
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              style={{
                WebkitMaskImage:
                  "linear-gradient(135deg, transparent 0%, transparent 38%, rgba(0,0,0,0.2) 47%, rgba(0,0,0,0.75) 58%, #000 68%, #000 100%)",
                maskImage:
                  "linear-gradient(135deg, transparent 0%, transparent 38%, rgba(0,0,0,0.2) 47%, rgba(0,0,0,0.75) 58%, #000 68%, #000 100%)",
              }}
            >
              <img
                ref={imgRef}
                src={service.images[0]}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-right pointer-events-none brightness-[0.7] saturate-[0.85] opacity-80 transition-transform duration-500 ease-out group-hover:opacity-100 group-hover:brightness-[0.85]"
              />
            </div>
          )}

          {/* Card Content Layer */}
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/90 text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
                <service.icon className="h-5 w-5" />
              </div>
              <div className="max-w-[62%] sm:max-w-[65%]">
                <h3 className="mt-5 text-lg font-semibold text-foreground transition-colors duration-200 group-hover:text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-200 group-hover:text-muted-foreground/90">
                  {service.desc}
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="text-xs font-semibold text-primary transition-colors group-hover:text-primary-hover">
                Ver más detalles
              </span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 shadow-md">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

export function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const introLabelRef = useRef<HTMLParagraphElement>(null);
  const introTitleRef = useRef<HTMLHeadingElement>(null);
  const introDescRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  function handleServiceClick(service: ServiceDetail) {
    setSelectedService(service);
    setModalOpen(true);
  }

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(
          [
            introLabelRef.current,
            introTitleRef.current,
            introDescRef.current,
            ".service-card-reveal",
          ],
          { opacity: 1, y: 0, x: 0, scale: 1, filter: "none" }
        );
        return;
      }

      // 1. SECTION INTRO TIMELINE
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (introLabelRef.current) {
        introTl.fromTo(
          introLabelRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );
      }

      if (introTitleRef.current) {
        introTl.fromTo(
          introTitleRef.current,
          { opacity: 0, y: 35, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power4.out" },
          "-=0.4"
        );
      }

      if (introDescRef.current) {
        introTl.fromTo(
          introDescRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.5"
        );
      }

      // 2. GRID CARDS COORDINATED ENTRANCE
      const cards = gsap.utils.toArray<HTMLElement>(".service-card-reveal");

      ScrollTrigger.batch(cards, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          batch.forEach((card, i) => {
            const index = Number(card.getAttribute("data-index") || i);
            const mode = index % 3;

            let fromVars: gsap.TweenVars = { opacity: 0 };

            if (mode === 0) {
              fromVars = { opacity: 0, y: 45 };
            } else if (mode === 1) {
              fromVars = { opacity: 0, y: 30, scale: 0.96 };
            } else {
              fromVars = { opacity: 0, y: 40, x: 20 };
            }

            gsap.fromTo(
              card,
              fromVars,
              {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                duration: 0.9,
                delay: i * 0.08,
                ease: "power3.out",
              }
            );
          });
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="servicios" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p ref={introLabelRef} className="text-sm font-medium text-primary">
            Servicios
          </p>
          <h2
            ref={introTitleRef}
            className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl"
          >
            Un laboratorio completo para tu{" "}
            <span className="relative inline-block highlight-orange font-bold">
              presencia
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            digital
          </h2>
          <p ref={introDescRef} className="mt-4 text-lg text-muted-foreground">
            Cada disciplina trabaja conectada. Diseñamos interfaces donde el rendimiento y la
            estética trabajan juntos.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, idx) => (
            <ServiceCardItem
              key={s.title}
              service={s}
              index={idx}
              onClick={() => handleServiceClick(s)}
            />
          ))}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
