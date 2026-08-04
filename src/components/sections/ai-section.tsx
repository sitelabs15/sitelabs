import { useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { TiltCard } from "@/components/interactive";
import { Bot, Workflow, FileText, Sparkles, Cpu, BarChart3, ExternalLink, ArrowRight } from "lucide-react";
import automatikaLogo from "@/assets/automatikalogo.png";
import { ServiceModal, type ServiceDetail } from "./service-modal";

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

export function AISection() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  function handleServiceClick(service: ServiceDetail) {
    setSelectedService(service);
    setModalOpen(true);
  }

  return (
    <section id="ia-automatizaciones" className="relative overflow-hidden py-28">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(138,63,252,0.18), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8A3FFC]/30 bg-[#8A3FFC]/10 px-4 py-1.5 text-xs font-semibold text-[#8A3FFC] backdrop-blur">
            <span>Inteligencia Artificial & Automatización</span>
          </div>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Soluciones de Automatización con{" "}
            <span className="relative inline-block highlight-purple font-bold">
              IA
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-[#8A3FFC] animate-pulse" />
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Diseñamos e implementamos flujos y agentes inteligentes que optimizan procesos,
            reducen costos operativos y escalan la productividad de tu negocio.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiServices.map((s) => (
            <StaggerItem key={s.title}>
              <button
                type="button"
                className="w-full text-left h-full"
                onClick={() => handleServiceClick(s)}
                data-cursor-hover
                aria-label={`Ver detalles de ${s.title}`}
              >
                <TiltCard
                  glowColor="138, 63, 252"
                  className="relative flex h-full flex-col justify-between overflow-hidden p-6 hover:border-[rgba(138,63,252,0.4)] hover:shadow-[0_0_40px_-15px_rgba(138,63,252,0.3)]"
                >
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
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(138,63,252,0.3)] bg-surface/90 backdrop-blur-md"
                        style={{ color: "#8A3FFC" }}
                      >
                        <s.icon className="h-5 w-5" />
                      </div>
                      <div className="max-w-[62%] sm:max-w-[65%]">
                        <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
                      <span className="text-xs font-semibold text-[#8A3FFC] transition-colors">
                        Ver más detalles
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8A3FFC]/10 text-[#8A3FFC] transition-all duration-300 group-hover:bg-[#8A3FFC] group-hover:text-white group-hover:translate-x-0.5 shadow-md">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </button>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Automatika Collaboration Card */}
        <Reveal className="mt-14 flex justify-center">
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
        </Reveal>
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
