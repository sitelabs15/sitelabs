import { ServiceDefinition, ServiceId } from "./types";

export const SERVICES_CATALOG: Record<ServiceId, ServiceDefinition> = {
  web: {
    id: "web",
    title: "Desarrollo Web & E-Commerce",
    pillar: "Pilar 1: Presencia e Identidad",
    pillarBadge: "Pilar 1 · Presencia",
    shortDescription:
      "Landing pages, tiendas online y plataformas corporativas ultrarrápidas de alta conversión.",
    fullDescription:
      "Construimos tu espacio propio en internet con tecnología moderna (React, TypeScript y arquitecturas ligeras). Diseñadas a medida con tiempos de carga sub-segundo para convertir visitantes en clientes activos las 24/7.",
    features: [
      "Landing pages de alta conversión",
      "Tiendas online completas (E-Commerce)",
      "Sitios corporativos y portales a medida",
      "Optimización para móviles y velocidad extrema",
      "Integración de formularios y seguimiento de conversiones",
      "Hosting ultrarrápido y dominio seguro SSL",
    ],
    keyBenefits: [
      "Tu propio canal de ventas sin intermediarios",
      "Credibilidad institucional instantánea",
      "Mayor tasa de conversión de visitantes a clientes",
    ],
    diagnosticRole: "Plataforma central y canal de conversión directo de tu negocio en internet.",
    iconName: "Globe",
    colorAccent: "#ff7a00",
  },
  branding: {
    id: "branding",
    title: "Identidad Visual & Branding",
    pillar: "Pilar 1: Presencia e Identidad",
    pillarBadge: "Pilar 1 · Identidad",
    shortDescription:
      "Diseño de marcas sólidas, manuales de identidad, logotipos y mockups corporativos.",
    fullDescription:
      "Diseñamos y renovamos estratégicamente tu identidad visual para transmitir solidez, prestigio y confianza que te permitan cobrar mejores precios y destacar frente a la competencia.",
    features: [
      "Diseño o rediseño de logotipo profesional",
      "Manual de identidad corporativa (Brandbook)",
      "Paleta tipográfica y cromática exclusiva",
      "Mockups corporativos y aplicaciones de marca",
      "Papelería institucional y activos digitales",
      "Archivos vectoriales maestros en todos los formatos",
    ],
    keyBenefits: [
      "Percepción de alto valor y profesionalismo",
      "Coherencia visual en todos tus canales",
      "Diferenciación inmediata ante tus competidores",
    ],
    diagnosticRole:
      "Construcción de valor percibido y confianza para cerrar ventas con mejores márgenes.",
    iconName: "Palette",
    colorAccent: "#ff9433",
  },
  grafico: {
    id: "grafico",
    title: "Diseño Gráfico Publicitario",
    pillar: "Pilar 1: Presencia e Identidad",
    pillarBadge: "Pilar 1 · Publicidad",
    shortDescription:
      "Lonas de alto impacto, folletos, packaging y material publicitario listo para imprenta.",
    fullDescription:
      "Creamos todo el material gráfico publicitario con medidas exactas y máxima calidad. Archivos finales en alta resolución (PDF/CMYK) listos para llevar a imprenta o compartir digitalmente.",
    features: [
      "Diseño digital de lonas de gran formato y pendones",
      "Folletos comerciales, flyers, dípticos y trípticos",
      "Diseño de empaques y etiquetas de producto (Packaging)",
      "Tarjetas de presentación y papelería comercial",
      "Archivos maestros en alta resolución (PDF / AI / CMYK)",
      "Especificaciones y perfiles listos para imprenta",
    ],
    keyBenefits: [
      "Material visualmente impecable y profesional",
      "Atracción en puntos de venta físicos y eventos",
      "Cero errores de medidas o perfiles en imprenta",
    ],
    diagnosticRole: "Impacto visual y comunicación publicitaria en entornos físicos y comerciales.",
    iconName: "FileText",
    colorAccent: "#ff8400",
  },
  "menu-qr": {
    id: "menu-qr",
    title: "Menús Físicos & Digitales QR",
    pillar: "Pilar 1: Presencia e Identidad",
    pillarBadge: "Pilar 1 · Gastronomía",
    shortDescription:
      "Cartas físicas para restaurantes y menús digitales interactivos con código QR ultrarrápido.",
    fullDescription:
      "Diseñamos la experiencia de menú para restaurantes, cafeterías y bares: diseño de cartas físicas listas para imprenta y menú digital interactivo QR que carga al instante en smartphones.",
    features: [
      "Menús digitales interactivos con código QR dinámico",
      "Carga instantánea en smartphones sin instalar apps",
      "Diseño de carta física listo para imprenta",
      "Actualización ágil de platillos y precios",
      "Fotografía apetitosa y categorización clara",
      "Botón directo para pedidos o reservas a WhatsApp",
    ],
    keyBenefits: [
      "Aumento en el ticket promedio por presentación visual atractiva",
      "Ahorro constante en reimpresión de cartas",
      "Experiencia moderna y ágil para tus comensales",
    ],
    diagnosticRole:
      "Solución de venta y presentación ágil diseñada para el sector restaurantero y alimentos.",
    iconName: "UtensilsCrossed",
    colorAccent: "#f97316",
  },
  seo: {
    id: "seo",
    title: "Posicionamiento SEO Web",
    pillar: "Pilar 2: Atracción y Posicionamiento",
    pillarBadge: "Pilar 2 · SEO Orgánico",
    shortDescription:
      "Estrategias de SEO técnico y contenidos para posicionar tu negocio en los primeros lugares de Google.",
    fullDescription:
      "Optimizamos tu sitio web para que tus clientes ideales te encuentren en Google cuando busquen tus productos o servicios, generando tráfico orgánico calificado continuo sin pagar por clic.",
    features: [
      "Auditoría técnica SEO y corrección de indexación",
      "Investigación de palabras clave de alta intención de compra",
      "Optimización On-Page y Schema Markup",
      "Estrategia de contenidos y blog optimizado",
      "Construcción de autoridad y enlaces de calidad",
      "Monitoreo mensual de ranking y posicionamiento",
    ],
    keyBenefits: [
      "Flujo constante de clientes potenciales sin costo por clic",
      "Posicionamiento de marca como líder en Google",
      "Retorno de inversión acumulativo y sostenible a largo plazo",
    ],
    diagnosticRole:
      "Atracción constante de clientes que buscan activamente tus soluciones en Google.",
    iconName: "Search",
    colorAccent: "#38bdf8",
  },
  "maps-nfc": {
    id: "maps-nfc",
    title: "Google Maps & Tarjetas NFC/QR",
    pillar: "Pilar 2: Atracción y Posicionamiento",
    pillarBadge: "Pilar 2 · Local & NFC",
    shortDescription:
      "Optimización de Google Maps y tarjetas físicas NFC/QR para captar reseñas 5 estrellas al instante.",
    fullDescription:
      "Dominamos el SEO local de tu zona. Optimizamos tu perfil de Google Business y te entregamos tarjetas inteligentes NFC + QR para que tus clientes califiquen tu negocio en Google Maps con solo acercar su celular.",
    features: [
      "Optimización completa de Google Business Profile (Maps)",
      "Tarjetas inteligentes físicas NFC + QR para reseñas",
      "Aumento acelerado de calificaciones 5 estrellas reales",
      "Posicionamiento en el Top 3 local de búsquedas en mapa",
      "Estrategia de palabras clave por zona geográfica",
      "Gestión y respuesta estratégica de reputación digital",
    ],
    keyBenefits: [
      "Dominar las búsquedas locales de clientes cercanos",
      "Prueba social masiva que genera confianza inmediata",
      "Captación de reseñas en segundos en tu mostrador",
    ],
    diagnosticRole:
      "Atracción local hiper-relevante y captación ágil de reputación 5 estrellas en punto de venta.",
    iconName: "MapPin",
    colorAccent: "#34d399",
  },
  ads: {
    id: "ads",
    title: "Publicidad Digital & Facebook Ads",
    pillar: "Pilar 2: Atracción y Posicionamiento",
    pillarBadge: "Pilar 2 · Pauta Digital",
    shortDescription:
      "Campañas en Meta Ads y Google Ads hipersegmentadas para captar prospectos con ROI medible.",
    fullDescription:
      "Diseñamos y optimizamos campañas de anuncios en Meta (Facebook e Instagram) y Google con enfoque 100% data-driven para maximizar el retorno de inversión y reducir el costo por prospecto calificado.",
    features: [
      "Campañas publicitarias en Meta Ads (Facebook & Instagram)",
      "Google Ads Search & Performance Max",
      "Embudos de remarketing y retargeting avanzado",
      "Copywriting persuasivo y creativos publicitarios",
      "Optimización continua del costo por adquisición (CPA)",
      "Reportes ejecutivos de retorno de inversión (ROI)",
    ],
    keyBenefits: [
      "Generación inmediata y escalable de clientes potenciales",
      "Segmentación precisa de clientes con poder adquisitivo",
      "Control exacto de métricas y retorno sobre inversión",
    ],
    diagnosticRole:
      "Motor de aceleración comercial y atracción predecible de prospectos a corto plazo.",
    iconName: "Megaphone",
    colorAccent: "#ec4899",
  },
  marketplaces: {
    id: "marketplaces",
    title: "Marketplaces & TikTok Shop",
    pillar: "Pilar 2: Atracción y Posicionamiento",
    pillarBadge: "Pilar 2 · E-Commerce",
    shortDescription:
      "Configuración, catálogo optimizado y posicionamiento en Mercado Libre, Amazon y TikTok Shop.",
    fullDescription:
      "Expandimos los canales de venta de tus productos llevándolos a los marketplaces con mayor volumen: Mercado Libre, Amazon y TikTok Shop con listados optimizados para ganar la Buy Box.",
    features: [
      "Creación y configuración de tiendas en Marketplaces",
      "Optimización de títulos, fichas técnicas y SEO interno",
      "Estrategia comercial para TikTok Shop y catálogo",
      "Gestión de inventarios y logística integrada",
      "Campañas de publicidad patrocinada en plataformas",
      "Estrategia de precios competitivos y reputación",
    ],
    keyBenefits: [
      "Acceso directo a millones de compradores activos",
      "Diversificación de canales de facturación",
      "Aprovechamiento de la logística de Amazon y Mercado Libre",
    ],
    diagnosticRole:
      "Apertura y escalamiento de canales de venta masiva en los mayores mercados online.",
    iconName: "Store",
    colorAccent: "#facc15",
  },
  audiovisual: {
    id: "audiovisual",
    title: "Fotografía, Video & Renders 3D",
    pillar: "Pilar 2: Atracción y Posicionamiento",
    pillarBadge: "Pilar 2 · Audiovisual",
    shortDescription:
      "Fotografía comercial, producción de video y renders 3D fotorrealistas de alto impacto.",
    fullDescription:
      "Producimos fotografía comercial de producto, videos promocionales dinámicos y renders 3D fotorrealistas que elevan el valor percibido de tus productos y servicios sin fricciones.",
    features: [
      "Fotografía comercial de catálogo y producto",
      "Videos promocionales, reels y spots publicitarios",
      "Modelado y renders 3D fotorrealistas de producto",
      "Iluminación y materiales hiperrealistas",
      "Edición profesional, color grading y motion design",
      "Archivos optimizados para web, e-commerce y redes",
    ],
    keyBenefits: [
      "Presentación visual de nivel internacional",
      "Mayor tasa de conversión visual en anuncios y web",
      "Muestra de producto en 3D antes de fabricarlo",
    ],
    diagnosticRole:
      "Elevación del impacto visual y deseo de compra a través de contenido profesional.",
    iconName: "Video",
    colorAccent: "#a855f7",
  },
  pagos: {
    id: "pagos",
    title: "Pasarelas de Pago Universales",
    pillar: "Pilar 3: Conversión y Automatización",
    pillarBadge: "Pilar 3 · Cobros Seguros",
    shortDescription:
      "Integración de cobros seguros con Stripe, PayPal, SPEI, transferencias y cobros recurrentes.",
    fullDescription:
      "Eliminamos la fricción al cobrar. Integramos procesadores de pago líderes (Stripe, PayPal, transferencias SPEI, tarjetas de crédito y débito) con flujos de checkout seguros en 1 paso y suscripciones automáticas.",
    features: [
      "Integración de pasarelas líderes (Stripe, PayPal, Conekta)",
      "Flujos de checkout en 1 paso sin abandono de carrito",
      "Pagos únicos, diferidos a meses y suscripciones recurrentes",
      "Seguridad de transacciones con estándar PCI DSS",
      "Facturación y emisión de recibos automáticos",
      "Dashboard en tiempo real de ingresos y conciliación",
    ],
    keyBenefits: [
      "Cobros 24/7 sin necesidad de enviar números de cuenta manualmente",
      "Disminución radical del abandono en la compra",
      "Aceptación de tarjetas internacionales y métodos locales",
    ],
    diagnosticRole:
      "Infraestructura financiera automatizada para cobrar sin barreras ni tareas manuales.",
    iconName: "CreditCard",
    colorAccent: "#10b981",
  },
  whatsapp: {
    id: "whatsapp",
    title: "WhatsApp Business Estratégico",
    pillar: "Pilar 3: Conversión y Automatización",
    pillarBadge: "Pilar 3 · Cierre Comercial",
    shortDescription:
      "Embudos de WhatsApp, catálogos, respuestas automatizadas y flujos de cierre comercial directo.",
    fullDescription:
      "Convertimos tu WhatsApp en un canal de ventas de alto rendimiento: catálogos interactivos, mensajes de bienvenida persuasivos, secuencias de seguimiento y respuestas rápidas para cerrar más prospectos.",
    features: [
      "Configuración profesional de catálogo y perfil comercial",
      "Embudos de atención y seguimiento de prospectos",
      "Respuestas automáticas inteligentes y menús interactivos",
      "Etiquetado y segmentación de clientes por etapa de compra",
      "Integración de botones directos desde web y anuncios",
      "Capacitación a tu equipo comercial para aumentar cierres",
    ],
    keyBenefits: [
      "Atención inmediata en el canal favorito de tus clientes",
      "Recuperación de cotizaciones y prospectos fríos",
      "Cierre de ventas mucho más ágil y personalizado",
    ],
    diagnosticRole:
      "Optimización del canal de contacto directo para convertir conversaciones en ventas cerradas.",
    iconName: "MessageCircle",
    colorAccent: "#22c55e",
  },
  "ia-automatizacion": {
    id: "ia-automatizacion",
    title: "Inteligencia Artificial & Automatización",
    pillar: "Pilar 3: Conversión y Automatización",
    pillarBadge: "Pilar 3 · Automatización IA",
    shortDescription:
      "Asistentes de IA 24/7, calificación de prospectos y automatizaciones de flujos operativos.",
    fullDescription:
      "Implementamos agentes de Inteligencia Artificial entrenados con la información de tu empresa para calificar prospectos 24/7 y conectamos tus herramientas (CRM, WhatsApp, Hojas de cálculo) para ahorrar cientos de horas operativas.",
    features: [
      "Agentes de IA capacitados con la información de tu empresa",
      "Calificación de leads y agendamiento automático 24/7",
      "Generación y mejora de contenidos asistida por IA",
      "Automatización de sincronización de datos y CRM",
      "Conexión de herramientas en tiempo real (Make/Zapier/APIs)",
      "Reducción de hasta un 80% en tareas operativas repetitivas",
    ],
    keyBenefits: [
      "Atención y calificación instantánea a cualquier hora",
      "Ahorro masivo de tiempo y costos operativos",
      "Escalabilidad de tu negocio sin aumentar equipo desmedidamente",
    ],
    diagnosticRole:
      "Transformación tecnológica para operar con máxima eficiencia y atención ininterrumpida.",
    iconName: "Bot",
    colorAccent: "#8A3FFC",
  },
};

export const ALL_SERVICES_LIST = Object.values(SERVICES_CATALOG);
