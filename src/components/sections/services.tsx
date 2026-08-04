import { useState } from "react";
import {
  Globe,
  LayoutTemplate,
  Palette,
  Video,
  Clapperboard,
  Mail,
  Megaphone,
  PenLine,
  Rocket,
  HandCoins,
  Send,
  Box,
  ShoppingCart,
  CreditCard,
  BookOpen,
  Store,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { TiltCard } from "@/components/interactive";
import { ServiceModal, type ServiceDetail } from "./service-modal";

import imgWebsite from "@/assets/service-website.png";
import imgLanding from "@/assets/service-landing.png";
import imgBranding from "@/assets/service-branding.png";
import imgVideo from "@/assets/service-video.png";
import imgAnimation from "@/assets/service-animation.png";
import imgEmail from "@/assets/service-email.png";
import imgPaidMedia from "@/assets/service-paidmedia.png";
import imgCopywriting from "@/assets/service-copywriting.png";
import imgCampaigns from "@/assets/service-campaigns.png";
import imgDonations from "@/assets/service-donations.png";
import imgDirectMail from "@/assets/service-directmail.png";
import imgRenders from "@/assets/service-renders.png";
import imgEcommerce from "@/assets/service-ecommerce.png";
import imgPayments from "@/assets/service-payments.png";
import imgBlog from "@/assets/service-blog.png";
import imgStoreManagement from "@/assets/service-storemanagement.png";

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
    images: [imgWebsite, imgLanding],
  },
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    desc: "Páginas de alto rendimiento diseñadas alrededor de una sola acción.",
    fullDescription:
      "Creamos landing pages que convierten visitantes en clientes. Cada elemento está estratégicamente diseñado para guiar al usuario hacia una acción específica, maximizando tu retorno de inversión publicitaria.",
    features: [
      "Diseño orientado a conversión",
      "A/B testing integrado",
      "Carga ultra-rápida",
      "Formularios inteligentes",
      "Integración con CRM",
      "Métricas de conversión",
    ],
    images: [imgLanding, imgWebsite],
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
      "Copy para landing pages",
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
    icon: HandCoins,
    title: "Formularios de Donación",
    desc: "Formularios de donación diseñados para maximizar el aporte.",
    fullDescription:
      "Creamos formularios de donación optimizados que simplifican el proceso de dar. Diseñados con psicología de conversión, cada elemento está pensado para maximizar el aporte y facilitar donaciones recurrentes.",
    features: [
      "Formularios responsive",
      "Donaciones recurrentes",
      "Múltiples métodos de pago",
      "Niveles de donación",
      "Agradecimiento automatizado",
      "Reportes de recaudación",
    ],
    images: [imgDonations],
  },
  {
    icon: Send,
    title: "Correo Directo",
    desc: "Comunicación directa que integra lo físico con lo digital.",
    fullDescription:
      "Diseñamos piezas de correo directo que destacan en el buzón y conectan con tu estrategia digital. Combinamos lo mejor del marketing físico con tracking digital para crear campañas omnicanal medibles.",
    features: [
      "Diseño de piezas impresas",
      "QR codes con tracking",
      "Segmentación geográfica",
      "Personalización variable",
      "Integración digital",
      "Métricas de respuesta",
    ],
    images: [imgDirectMail],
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
  {
    icon: Store,
    title: "Gestión de Tiendas",
    desc: "Administración multicanal: tiendas web, Mercado Libre, TikTok Shop y Amazon.",
    fullDescription:
      "Gestionamos y optimizamos tu presencia en múltiples plataformas de venta. Desde tu tienda web propia hasta marketplaces como Mercado Libre, TikTok Shop y Amazon, nos encargamos de mantener tu inventario sincronizado, tus listings optimizados y tus ventas en crecimiento constante.",
    features: [
      "Gestión de tienda web propia",
      "Optimización en Mercado Libre",
      "Configuración de TikTok Shop",
      "Gestión de cuenta Amazon",
      "Sincronización de inventario",
      "Reportes multicanal",
    ],
    images: [imgStoreManagement],
  },
];

export function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  function handleServiceClick(service: ServiceDetail) {
    setSelectedService(service);
    setModalOpen(true);
  }

  return (
    <section id="servicios" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Servicios</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Un laboratorio completo para tu{" "}
            <span className="relative inline-block highlight-orange font-bold">
              presencia
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            digital
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Cada disciplina trabaja conectada. Diseñamos interfaces donde el rendimiento y la
            estética trabajan juntos.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <button
                type="button"
                className="w-full text-left h-full"
                onClick={() => handleServiceClick(s)}
                data-cursor-hover
                aria-label={`Ver detalles de ${s.title}`}
              >
                <TiltCard className="relative flex h-full flex-col justify-between overflow-hidden p-6">
                  {/* Diagonal Masked Image Layer */}
                  {s.images && s.images[0] && (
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
                        src={s.images[0]}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover object-right pointer-events-none brightness-[0.7] saturate-[0.85] opacity-80 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100 group-hover:brightness-[0.85]"
                      />
                    </div>
                  )}

                  {/* Card Content Layer */}
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/90 text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-primary/40">
                        <s.icon className="h-5 w-5" />
                      </div>
                      <div className="max-w-[62%] sm:max-w-[65%]">
                        <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
                      <span className="text-xs font-semibold text-primary transition-colors group-hover:text-primary-hover">
                        Ver más detalles
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-0.5 shadow-md">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <ServiceModal
        service={selectedService}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
