import { useState, useRef, useEffect } from "react";
import {
  Globe,
  Palette,
  FileText,
  UtensilsCrossed,
  Search,
  MapPin,
  Megaphone,
  Store,
  Video,
  CreditCard,
  MessageCircle,
  Bot,
  ArrowRight,
  Sparkles,
  Layers,
} from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";
import { ServiceModal, type ServiceDetail } from "./service-modal";
import { cn } from "@/lib/utils";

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
import imgMenuQR from "@/assets/service-menu-qr.jpg";
import imgNfcQr from "@/assets/service-nfc-qr.png";

const PILLAR_CATEGORIES = [
  { id: "all", label: "Todos los Pilares" },
  { id: "pilar1", label: "Pilar 1: Presencia e Identidad" },
  { id: "pilar2", label: "Pilar 2: Atracción y Posicionamiento" },
  { id: "pilar3", label: "Pilar 3: Conversión y Automatización" },
] as const;

const services: (ServiceDetail & { pillarId: "pilar1" | "pilar2" | "pilar3" })[] = [
  // PILAR 1: PRESENCIA E IDENTIDAD
  {
    pillarId: "pilar1",
    pillarBadge: "Pilar 1 · Presencia",
    pillar: "Pilar 1: Presencia e Identidad (Tu espacio en internet)",
    icon: Globe,
    title: "Desarrollo Web & E-Commerce",
    desc: "Landing pages, tiendas online y sitios corporativos ultrarrápidos construidos a la medida.",
    fullDescription:
      "Construimos tu espacio propio en internet con tecnología moderna (React, TypeScript y arquitecturas ligeras). Cada plataforma se diseña a medida con tiempos de carga sub-segundo (Lighthouse 99/100), optimizada para convertir visitantes en clientes las 24 horas del día.",
    features: [
      "Landing pages de alta conversión",
      "Tiendas en línea completas (E-commerce)",
      "Plataformas web corporativas y SaaS",
      "Diseño UI/UX adaptado a tu cliente ideal",
      "Velocidad de carga extrema (Core Web Vitals)",
      "Hosting premium, dominio y soporte continuo",
    ],
    images: [imgWebsite, imgEcommerce],
  },
  {
    pillarId: "pilar1",
    pillarBadge: "Pilar 1 · Identidad",
    pillar: "Pilar 1: Presencia e Identidad (Tu espacio en internet)",
    icon: Palette,
    title: "Identidad Visual & Branding",
    desc: "Diseño de marcas sólidas, manuales de identidad, logotipos y mockups corporativos.",
    fullDescription:
      "Diseñamos o renovamos estratégicamente tu identidad visual para que transmita confianza, prestigio y permita a tu empresa cobrar precios más altos en su industria.",
    features: [
      "Diseño o rediseño de logotipo profesional",
      "Manual de identidad corporativa (Brandbook)",
      "Paleta de colores, tipografías y reglas de uso",
      "Mockups de producto e identidad corporativa",
      "Papelería corporativa y aplicaciones digitales",
      "Activos vectoriales listos para cualquier medio",
    ],
    images: [imgBranding],
  },
  {
    pillarId: "pilar1",
    pillarBadge: "Pilar 1 · Diseño Digital",
    pillar: "Pilar 1: Presencia e Identidad (Tu espacio en internet)",
    icon: FileText,
    title: "Diseño Gráfico Publicitario",
    desc: "Diseño de lonas de alto impacto, folletos, packaging y material publicitario en archivos digitales listos para imprenta.",
    fullDescription:
      "Creamos todo el arte y diseño gráfico profesional que tu negocio necesita con medidas exactas y máxima calidad. Te entregamos los archivos digitales finales en alta resolución (PDF, vectores, curvas y perfil de color CMYK) listos para que los lleves a tu imprenta de confianza.",
    features: [
      "Diseño digital de lonas de gran formato y pendones",
      "Folletos comerciales, flyers, dípticos y trípticos",
      "Diseño de empaque y etiquetas de producto (Packaging)",
      "Tarjetas de presentación y papelería corporativa",
      "Archivos maestros en alta resolución (PDF / AI / CMYK)",
      "Especificaciones y perfiles de color listos para imprenta",
    ],
    images: [imgCampaigns],
  },
  {
    pillarId: "pilar1",
    pillarBadge: "Pilar 1 · Gastronomía",
    pillar: "Pilar 1: Presencia e Identidad (Tu espacio en internet)",
    icon: UtensilsCrossed,
    title: "Menús Físicos & Digitales QR",
    desc: "Diseño de cartas físicas para restaurantes y menús digitales interactivos con código QR.",
    fullDescription:
      "Diseñamos la experiencia de menú perfecta para restaurantes, cafeterías y bares. Te entregamos el diseño digital de tus cartas listo para imprenta, acompañado de tu menú digital interactivo con código QR que carga al instante en cualquier teléfono.",
    features: [
      "Menús digitales interactivos con código QR",
      "Carga instantánea en smartphones sin descargar apps",
      "Diseño digital de carta física listo para imprenta",
      "Actualización de precios y platillos en tiempo real",
      "Fotografía apetitosa y categorización clara",
      "Integración de botón de pedidos directos a WhatsApp",
    ],
    images: [imgMenuQR],
  },

  // PILAR 2: ATRACCIÓN Y POSICIONAMIENTO
  {
    pillarId: "pilar2",
    pillarBadge: "Pilar 2 · Posicionamiento",
    pillar: "Pilar 2: Atracción y Posicionamiento (Ser encontrado)",
    icon: Search,
    title: "Posicionamiento SEO Web",
    desc: "Estrategias de SEO técnico y contenido que posicionan tu negocio en los primeros lugares de Google.",
    fullDescription:
      "Optimizamos tu sitio para que tus clientes ideales te encuentren en Google cuando busquen activamente tus productos o servicios, generando un flujo constante de tráfico orgánico sin depender de pauta.",
    features: [
      "Auditoría técnica SEO y corrección de indexación",
      "Investigación de palabras clave con intención de compra",
      "Optimización On-Page y Schema Markup",
      "Creación de blog y artículos optimizados para SEO",
      "Estrategia de autoridad y enlaces de calidad",
      "Monitoreo mensual de ranking y tráfico orgánico",
    ],
    images: [imgBlog],
  },
  {
    pillarId: "pilar2",
    pillarBadge: "Pilar 2 · Local & NFC",
    pillar: "Pilar 2: Atracción y Posicionamiento (Ser encontrado)",
    icon: MapPin,
    title: "Google Maps & Tarjetas NFC/QR",
    desc: "Optimización de perfil de Google Maps y tarjetas físicas NFC/QR para captar reseñas 5 estrellas al instante.",
    fullDescription:
      "Dominamos el SEO Local en tu ciudad. Optimizamos tu perfil de Google Business y te entregamos tarjetas inteligentes físicas con chip NFC y QR para que tus clientes califiquen tu negocio en Google Maps con solo acercar su celular.",
    features: [
      "Optimización completa de Google Business Profile (Maps)",
      "Tarjetas inteligentes físicas NFC + QR para reseñas",
      "Aumento acelerado de calificaciones 5 estrellas reales",
      "Posicionamiento en los 3 primeros lugares del mapa local",
      "Estrategia de palabras clave locales por zona geográfica",
      "Monitoreo de reputación y reseñas de clientes",
    ],
    images: [imgNfcQr],
  },
  {
    pillarId: "pilar2",
    pillarBadge: "Pilar 2 · Pauta Digital",
    pillar: "Pilar 2: Atracción y Posicionamiento (Ser encontrado)",
    icon: Megaphone,
    title: "Publicidad Digital & Facebook Ads",
    desc: "Campañas de pauta publicitaria hipersegmentadas y orientadas a captar clientes con ROI positivo.",
    fullDescription:
      "Gestionamos tus campañas de anuncios en Meta Ads (Facebook e Instagram) y Google Ads con un enfoque 100% data-driven para maximizar el retorno de inversión y reducir el costo por lead.",
    features: [
      "Campañas en Meta Ads (Facebook & Instagram)",
      "Google Ads Search & Performance Max",
      "Embudos de remarketing y retargeting avanzado",
      "Copywriting persuasivo y creativos publicitarios",
      "Optimización continua del costo por adquisición (CPA)",
      "Reportes ejecutivos de retorno de inversión (ROI)",
    ],
    images: [imgPaidMedia],
  },
  {
    pillarId: "pilar2",
    pillarBadge: "Pilar 2 · E-Commerce Multicanal",
    pillar: "Pilar 2: Atracción y Posicionamiento (Ser encontrado)",
    icon: Store,
    title: "Marketplaces & TikTok Shop",
    desc: "Configuración, optimización de catálogo y posicionamiento en Mercado Libre, Amazon y TikTok Shop.",
    fullDescription:
      "Expandimos los canales de venta de tus productos llevándolos a los marketplaces más grandes de México y el mundo: Mercado Libre, Amazon y TikTok Shop con listados optimizados para ganar la Buy Box.",
    features: [
      "Creación y configuración de tiendas en Marketplaces",
      "Optimización de títulos, fichas técnicas y SEO interno",
      "Estrategia comercial para TikTok Shop",
      "Gestión de inventarios y logística integrada",
      "Campañas de publicidad patrocinada en plataformas",
      "Estrategia de precios competitivos y reputación",
    ],
    images: [imgEcommerce],
  },
  {
    pillarId: "pilar2",
    pillarBadge: "Pilar 2 · Producción Audiovisual",
    pillar: "Pilar 2: Atracción y Posicionamiento (Ser encontrado)",
    icon: Video,
    title: "Fotografía, Video & Renders 3D",
    desc: "Producción audiovisual profesional y renders 3D fotorrealistas que elevan el valor de tu producto.",
    fullDescription:
      "Producimos fotografía comercial de alta calidad, videos promocionales para redes y renders 3D fotorrealistas que muestran tu producto de forma impactante sin necesidad de costosas sesiones físicas.",
    features: [
      "Fotografía comercial de catálogo y producto",
      "Videos promocionales, reels y spots publicitarios",
      "Modelado y renders 3D fotorrealistas de producto",
      "Iluminación y materiales hiperrealistas",
      "Edición profesional, color grading y música con derechos",
      "Archivos optimizados para web, e-commerce y redes",
    ],
    images: [imgRenders, imgVideo],
  },

  // PILAR 3: CONVERSIÓN Y AUTOMATIZACIÓN
  {
    pillarId: "pilar3",
    pillarBadge: "Pilar 3 · Cobros Seguros",
    pillar: "Pilar 3: Conversión y Automatización (Cerrar más ventas)",
    icon: CreditCard,
    title: "Pasarelas de Pago Universales",
    desc: "Integración de cobros seguros con Stripe, PayPal, SPEI, transferencias y pagos recurrentes sin fricción.",
    fullDescription:
      "Eliminamos la fricción al momento de cobrar. Integramos procesadores de pago líderes (Stripe, PayPal, transferencias SPEI, tarjetas de crédito y débito) con flujos de checkout en 1 solo paso y soporte para suscripciones.",
    features: [
      "Integración de pasarelas líderes (Stripe, PayPal, Conekta)",
      "Flujos de checkout en 1 paso sin abandono de carrito",
      "Pagos únicos, diferidos a meses y suscripciones recurrentes",
      "Seguridad de transacciones con estándar PCI DSS",
      "Facturación y emisión de recibos automáticos",
      "Dashboard en tiempo real de métricas de ingresos",
    ],
    images: [imgPayments],
  },
  {
    pillarId: "pilar3",
    pillarBadge: "Pilar 3 · Cierre Comercial",
    pillar: "Pilar 3: Conversión y Automatización (Cerrar más ventas)",
    icon: MessageCircle,
    title: "WhatsApp Business Estratégico",
    desc: "Embudos de mensajería, catálogos, respuestas automatizadas y flujos de cierre directo por WhatsApp.",
    fullDescription:
      "Convertimos tu WhatsApp en una máquina de ventas. Diseñamos catálogos interactivos, mensajes de bienvenida persuasivos, respuestas rápidas y secuencias de seguimiento para no dejar escapar ningún cliente potencial.",
    features: [
      "Configuración profesional de catálogo y perfil comercial",
      "Embudos de atención y seguimiento de prospectos",
      "Respuestas automáticas inteligentes y menús interactivos",
      "Etiquetado y segmentación de clientes por etapa de compra",
      "Integración de botones directos desde web y anuncios",
      "Capacitación a tu equipo comercial para aumentar cierres",
    ],
    images: [imgEmail],
  },
  {
    pillarId: "pilar3",
    pillarBadge: "Pilar 3 · Automatización IA",
    pillar: "Pilar 3: Conversión y Automatización (Cerrar más ventas)",
    icon: Bot,
    title: "Inteligencia Artificial & Automatización",
    desc: "Asistentes de IA 24/7, fotografía/video asistidos con IA y automatizaciones de flujos operativos.",
    fullDescription:
      "Implementamos agentes de Inteligencia Artificial entrenados con la información de tu empresa para calificar prospectos 24/7 y automatizamos la sincronización entre tu web, CRM y WhatsApp para ahorrar cientos de horas de trabajo.",
    features: [
      "Agentes de IA capacitados con la información de tu empresa",
      "Calificación de leads y agendamiento automático 24/7",
      "Generación y mejora de contenidos con IA",
      "Animaciones micro-interactivas y motion de marca",
      "Conexión de herramientas en tiempo real (CRM, WhatsApp, Sheets)",
      "Reducción de hasta un 80% en tareas operativas repetitivas",
    ],
    images: [imgAnimation, imgCopywriting],
  },
];

function ServiceCardItem({
  service,
  index,
  onClick,
}: {
  service: (typeof services)[0];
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
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/90 text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
                  <service.icon className="h-5 w-5" />
                </div>
                {service.pillarBadge && (
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {service.pillarBadge}
                  </span>
                )}
              </div>
              <div className="max-w-[62%] sm:max-w-[68%]">
                <h3 className="mt-5 text-lg font-bold text-foreground transition-colors duration-200 group-hover:text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-200 group-hover:text-muted-foreground/90">
                  {service.desc}
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="text-xs font-semibold text-primary transition-colors group-hover:text-primary-hover">
                Ver detalles y entregables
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
  const [selectedPillar, setSelectedPillar] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const introLabelRef = useRef<HTMLParagraphElement>(null);
  const introTitleRef = useRef<HTMLHeadingElement>(null);
  const introDescRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredServices =
    selectedPillar === "all" ? services : services.filter((s) => s.pillarId === selectedPillar);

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
          { opacity: 1, y: 0, x: 0, scale: 1, filter: "none" },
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
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        );
      }

      if (introTitleRef.current) {
        introTl.fromTo(
          introTitleRef.current,
          { opacity: 0, y: 35, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power4.out" },
          "-=0.4",
        );
      }

      if (introDescRef.current) {
        introTl.fromTo(
          introDescRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.5",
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

            gsap.fromTo(card, fromVars, {
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              duration: 0.9,
              delay: i * 0.08,
              ease: "power3.out",
            });
          });
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [selectedPillar]);

  return (
    <section ref={sectionRef} id="servicios" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p
            ref={introLabelRef}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Catálogo de Soluciones · 3 Pilares Estratégicos
          </p>
          <h2
            ref={introTitleRef}
            className="mt-3 text-4xl font-bold tracking-tight text-gradient sm:text-5xl"
          >
            Todo lo que tu negocio necesita para{" "}
            <span className="relative inline-block highlight-orange font-bold">
              vender y crecer
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            en internet.
          </h2>
          <p ref={introDescRef} className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Organizamos nuestras soluciones en{" "}
            <strong className="text-foreground">3 pilares estratégicos</strong> para tu empresa:
            desde la construcción de tu infraestructura y presencia visual, hasta la atracción
            masiva de clientes y la automatización de cobros y ventas con IA.
          </p>
        </div>

        {/* Pillar Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-border/60 pb-6">
          {PILLAR_CATEGORIES.map((tab) => {
            const isSelected = selectedPillar === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPillar(tab.id)}
                data-cursor-hover
                className={cn(
                  "rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-[1.02]"
                    : "border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((s, idx) => (
            <ServiceCardItem
              key={s.title}
              service={s}
              index={idx}
              onClick={() => handleServiceClick(s)}
            />
          ))}
        </div>
      </div>

      <ServiceModal service={selectedService} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
