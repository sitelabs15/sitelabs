import { useState, useRef, useEffect } from "react";
import { Bot, Workflow, FileText, Sparkles, Cpu, BarChart3, ExternalLink, ArrowRight } from "lucide-react";
import automatikaLogo from "@/assets/automatikalogo.png";
import { ServiceModal, type ServiceDetail } from "./service-modal";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";

import imgWebsite from "@/assets/service-website.png";
import imgLanding from "@/assets/service-landing.png";
import imgPaidMedia from "@/assets/service-paidmedia.png";
import imgEcommerce from "@/assets/service-ecommerce.png";
import imgDirectMail from "@/assets/service-directmail.png";
import imgBlog from "@/assets/service-blog.png";
import imgCopywriting from "@/assets/service-copywriting.png";
import imgCampaigns from "@/assets/service-campaigns.png";
import imgPayments from "@/assets/service-payments.png";
import imgRenders from "@/assets/service-renders.png";
import imgStoreManagement from "@/assets/service-storemanagement.png";
import imgDonations from "@/assets/service-donations.png";

const aiServices: ServiceDetail[] = [
  {
    icon: Bot,
    title: "Agentes de IA para Ventas y Soporte",
    desc: "Asistentes virtuales 24/7 capacitados con la información de tu empresa para calificar leads y atenciones personalizadas.",
    fullDescription:
      "Desarrollamos e implementamos agentes de Inteligencia Artificial entrenados específicamente con la base de conocimientos, catálogo y procesos de tu empresa. Estos asistentes atienden a tus clientes por WhatsApp, web o correo, responden dudas complejas, califican prospectos y cierran citas automáticamente a cualquier hora del día.",
    features: [
      "Entrenados con la documentación y datos de tu empresa",
      "Respuestas multicanal (WhatsApp, Webchat, Email)",
      "Calificación automática de prospectos (Leads)",
      "Agendamiento de citas e integración con calendarios",
      "Traspaso fluido a agentes humanos cuando se requiera",
      "Dashboard de conversaciones y analítica de sentiment",
    ],
    images: [imgWebsite, imgLanding],
  },
  {
    icon: Workflow,
    title: "Automatización de Flujos y CRM",
    desc: "Conexiones inteligentes entre tus herramientas (WhatsApp, CRM, Email, Sheets) para operar en piloto automático.",
    fullDescription:
      "Conectamos todo tu ecosistema de software (HubSpot, Salesforce, Make, Zapier, WhatsApp API, Notion) para eliminar la entrada manual de datos y la pérdida de seguimiento. Los flujos inteligentes activan acciones automáticas basadas en el comportamiento del usuario, manteniendo tus ventas e inventarios sincronizados al segundo.",
    features: [
      "Sincronización bidireccional de CRM y herramientas",
      "Disparadores y automatizaciones por comportamiento",
      "Notificaciones internas instantáneas (Slack/WhatsApp)",
      "Limpieza y enriquecimiento de datos con IA",
      "Reducción de tareas repetitivas hasta un 90%",
      "Monitoreo de salud de integraciones 24/7",
    ],
    images: [imgPaidMedia, imgEcommerce],
  },
  {
    icon: FileText,
    title: "Procesamiento de Documentos",
    desc: "Extracción y análisis inteligente de datos en facturas, contratos e informes con modelos de visión y lenguaje.",
    fullDescription:
      "Transformamos documentos no estructurados (PDFs, facturas, contratos, recibos, órdenes de compra e imágenes) en datos estructurados y listos para procesar. Utilizando modelos de visión por computadora y LLMs avanzados, extraemos información clave con precisión milimétrica y la inyectamos directamente en tu base de datos o sistema contable.",
    features: [
      "Extracción OCR + LLM de alta precisión",
      "Procesamiento de PDFs, imágenes y manuscritos",
      "Validación cruzada y detección de anomalías",
      "Integración directa a ERPs y sistemas contables",
      "Clasificación y etiquetado automático de archivos",
      "Ahorro de cientos de horas de digitación manual",
    ],
    images: [imgDirectMail, imgBlog],
  },
  {
    icon: Sparkles,
    title: "Generación de Contenido Acelerada",
    desc: "Sistemas para crear copys, imágenes y reportes optimizados a escala conservando la voz de tu marca.",
    fullDescription:
      "Construimos motores de generación de contenido asistidos por IA adaptados exactamente a las guías de estilo, tono y voz de tu marca. Desde la creación de artículos SEO para tu blog, guiones para redes sociales y descripciones de producto masivas para e-commerce, aceleramos la producción de contenido manteniendo un estándar de calidad editorial superior.",
    features: [
      "Motores adaptados al Brand Voice de tu empresa",
      "Generación masiva de copys y fichas de producto",
      "Creación de artículos estructurados con SEO",
      "Plantillas para anuncios y secuencias de email",
      "Revisión de tono y control de calidad asistido",
      "Escalabilidad de contenido x10 en minutos",
    ],
    images: [imgCopywriting, imgCampaigns],
  },
  {
    icon: Cpu,
    title: "Integración de Modelos de IA",
    desc: "Implementación a medida de LLMs (OpenAI, Claude, Llama) conectados directamente a tus sistemas e infraestructura.",
    fullDescription:
      "Integramos los modelos de lenguaje más avanzados del mercado (OpenAI GPT-4o, Anthropic Claude 3.5, Llama 3) directamente en el código de tus productos digitales o software interno. Diseñamos arquitecturas RAG (Retrieval-Augmented Generation) seguras, garantizando que la información sensible de tu empresa permanezca privada y protegida.",
    features: [
      "Arquitecturas RAG con bases de datos vectoriales",
      "Integración segura vía API con OpenAI, Claude y Llama",
      "Privacidad de datos e infraestructura aislada",
      "Ajuste fino (Fine-Tuning) de modelos según la industria",
      "Optimización de latencia y consumo de tokens",
      "APIs personalizadas para el consumo interno de tu equipo",
    ],
    images: [imgPayments, imgRenders],
  },
  {
    icon: BarChart3,
    title: "Análisis Predictivo & BI",
    desc: "Algoritmos inteligentes que analizan métricas de negocio para detectar patrones y anticipar oportunidades.",
    fullDescription:
      "Convertimos tus datos históricos en ventajas competitivas accionables. Desarrollamos tableros ejecutivos alimentados por IA que no solo muestran lo que ocurrió, sino que identifican tendencias ocultas, predicen la fuga de clientes (Churn), estiman la demanda futura e identifican las acciones comerciales de mayor impacto.",
    features: [
      "Tableros inteligentes con resúmenes ejecutivos en LN",
      "Modelos de predicción de Churn y LTV de clientes",
      "Detección de patrones y anomalías operativas",
      "Pronóstico inteligente de ventas y demanda",
      "Reportación automatizada para directivos",
      "Conexión a múltiples fuentes de datos estructurados",
    ],
    images: [imgStoreManagement, imgDonations],
  },
];

function AICardItem({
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
      data-ai-card
      data-index={index}
      className="ai-card-reveal h-full opacity-0 will-change-transform"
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
          className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(138,63,252,0.22)] bg-card/80 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[rgba(138,63,252,0.55)] hover:shadow-[0_0_35px_-10px_rgba(138,63,252,0.35)]"
        >
          {/* Reactive Purple Spotlight Glow */}
          {mousePos.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(220px circle at ${mousePos.x}% ${mousePos.y}%, rgba(138, 63, 252, 0.22), transparent 70%)`,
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
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(138,63,252,0.35)] bg-surface/90 backdrop-blur-md transition-colors duration-300 group-hover:border-[rgba(138,63,252,0.65)] group-hover:bg-[#8A3FFC]/15"
                style={{ color: "#8A3FFC" }}
              >
                <service.icon className="h-5 w-5" />
              </div>
              <div className="max-w-[62%] sm:max-w-[65%]">
                <h3 className="mt-5 text-lg font-semibold text-foreground transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-200">
                  {service.desc}
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="text-xs font-semibold text-[#8A3FFC] transition-colors group-hover:text-[#9f5aff]">
                Ver más detalles
              </span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8A3FFC]/10 text-[#8A3FFC] transition-all duration-300 group-hover:bg-[#8A3FFC] group-hover:text-white group-hover:translate-x-1 shadow-md">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

export function AISection() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const parallaxShapeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const partnerRef = useRef<HTMLDivElement>(null);

  function handleServiceClick(service: ServiceDetail) {
    setSelectedService(service);
    setModalOpen(true);
  }

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();
      const isMobile = window.innerWidth < 1024 || reduced;

      if (reduced) {
        gsap.set(
          [
            labelRef.current,
            titleRef.current,
            descRef.current,
            partnerRef.current,
            ".ai-card-reveal",
          ],
          { opacity: 1, y: 0, scale: 1, filter: "none" }
        );
        return;
      }

      // 1. AMBIENT PURPLE GLOW TRANSITION (Fade in on enter, fade out on exit)
      if (ambientGlowRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 90%",
          end: "top 35%",
          scrub: true,
          animation: gsap.fromTo(
            ambientGlowRef.current,
            { opacity: 0, scale: 0.85 },
            { opacity: 0.65, scale: 1, ease: "none" }
          ),
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "bottom 60%",
          end: "bottom 10%",
          scrub: true,
          animation: gsap.to(ambientGlowRef.current, {
            opacity: 0,
            scale: 0.9,
            ease: "none",
          }),
        });
      }

      // Differential Background Parallax Shape (Desktop only)
      if (!isMobile && parallaxShapeRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
          animation: gsap.fromTo(
            parallaxShapeRef.current,
            { y: -60, opacity: 0.2 },
            { y: 60, opacity: 0.45, ease: "none" }
          ),
        });
      }

      // 2. TITLE & HEADER INTRO (ScrollTrigger)
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (labelRef.current) {
        headerTl.fromTo(
          labelRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );
      }

      if (titleRef.current) {
        headerTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power4.out" },
          "-=0.4"
        );
      }

      if (descRef.current) {
        headerTl.fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.5"
        );
      }

      // 3. CASCADING CARDS SEQUENCE
      // Row 1 (indices 0, 1, 2) staggers left-to-right
      const row1Cards = gsap.utils.toArray<HTMLElement>(".ai-card-reveal[data-index='0'], .ai-card-reveal[data-index='1'], .ai-card-reveal[data-index='2']");
      // Row 2 (indices 3, 4, 5) staggers with offset
      const row2Cards = gsap.utils.toArray<HTMLElement>(".ai-card-reveal[data-index='3'], .ai-card-reveal[data-index='4'], .ai-card-reveal[data-index='5']");

      ScrollTrigger.batch(row1Cards, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 40, scale: 0.97, filter: isMobile ? "none" : "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.85,
              stagger: 0.09,
              ease: "power3.out",
            }
          );
        },
      });

      ScrollTrigger.batch(row2Cards, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 40, scale: 0.97, filter: isMobile ? "none" : "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.85,
              stagger: {
                each: 0.09,
                from: "end", // Offset/reversed sequence for row 2
              },
              ease: "power3.out",
            }
          );
        },
      });

      // 4. AUTOMATIKA PARTNER CARD
      if (partnerRef.current) {
        ScrollTrigger.create({
          trigger: partnerRef.current,
          start: "top 90%",
          once: true,
          animation: gsap.fromTo(
            partnerRef.current,
            { opacity: 0, y: 25, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
          ),
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ia-automatizaciones"
      className="relative overflow-hidden py-28"
    >
      {/* 1. Subtly Introduced Soft Purple Ambient Glow */}
      <div
        ref={ambientGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[550px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] opacity-0 mix-blend-screen"
        style={{
          background: "radial-gradient(circle, rgba(138,63,252,0.24) 0%, rgba(138,63,252,0.06) 55%, transparent 70%)",
          willChange: "transform, opacity",
        }}
      />

      {/* Background Floating Secondary Light Shape */}
      <div
        ref={parallaxShapeRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[25%] h-[350px] w-[450px] rounded-full blur-[130px] opacity-0 mix-blend-screen hidden lg:block"
        style={{
          background: "radial-gradient(circle, rgba(138,63,252,0.16) 0%, transparent 65%)",
          willChange: "transform",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            ref={labelRef}
            className="inline-flex items-center gap-2 rounded-full border border-[#8A3FFC]/35 bg-[#8A3FFC]/10 px-4 py-1.5 text-xs font-semibold text-[#8A3FFC] backdrop-blur"
          >
            <span>Inteligencia Artificial & Automatización</span>
          </div>

          <h2
            ref={titleRef}
            className="mt-4 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl"
          >
            Soluciones de Automatización con{" "}
            <span className="relative inline-block highlight-purple font-bold">
              IA
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-[#8A3FFC] animate-pulse" />
            </span>
          </h2>

          <p
            ref={descRef}
            className="mt-4 text-lg leading-relaxed text-muted-foreground"
          >
            Diseñamos e implementamos flujos y agentes inteligentes que optimizan procesos,
            reducen costos operativos y escalan la productividad de tu negocio.
          </p>
        </div>

        {/* AI Services Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiServices.map((s, idx) => (
            <AICardItem
              key={s.title}
              service={s}
              index={idx}
              onClick={() => handleServiceClick(s)}
            />
          ))}
        </div>

        {/* Automatika Collaboration Card */}
        <div ref={partnerRef} className="mt-14 flex justify-center opacity-0 will-change-transform">
          <div className="group relative inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 rounded-2xl border border-[rgba(138,63,252,0.35)] bg-surface/80 px-8 py-5 backdrop-blur-xl transition-all duration-500 hover:border-[#8A3FFC]/70 hover:shadow-[0_0_50px_-10px_rgba(138,63,252,0.4)]">
            <span className="text-xs uppercase tracking-widest font-semibold text-muted-foreground sm:text-sm">
              Servicios proporcionados por
            </span>
            <div className="flex items-center gap-2 rounded-xl bg-black/40 px-5 py-2.5 border border-white/10 shadow-inner">
              <img
                src={automatikaLogo}
                alt="Automatika Logo"
                className="h-8 w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Sliding "Visitar sitio" button on hover */}
            <div className="flex items-center transition-all duration-500 ease-out opacity-0 max-w-0 overflow-hidden group-hover:max-w-[160px] group-hover:opacity-100">
              <a
                href="https://automatika-nu.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="inline-flex items-center gap-2 rounded-xl bg-[#8A3FFC] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#7b33e3] hover:shadow-[0_0_25px_rgba(138,63,252,0.7)] whitespace-nowrap"
              >
                <span>Visitar sitio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        open={modalOpen}
        onOpenChange={setModalOpen}
        accentColor="purple"
        ctaUrl="https://automatika-nu.vercel.app/"
      />
    </section>
  );
}
