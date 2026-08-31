import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";

export interface FAQItemData {
  question: string;
  answer: string;
}

export interface FAQProps {
  title?: string;
  subtitle?: string;
  categories?: Record<string, string>;
  faqData?: Record<string, FAQItemData[]>;
  className?: string;
}

const defaultCategories: Record<string, string> = {
  modelo: "Ventajas & Modelo Flexible",
  pilares: "3 Pilares de Soluciones",
  embudo: "Diagnóstico & Embudo",
  ia: "Automatización & IA",
};

const defaultFaqData: Record<string, FAQItemData[]> = {
  modelo: [
    {
      question:
        "¿Cómo funciona el modelo de 'Departamento Digital Externo' y por qué es más conveniente?",
      answer:
        "Actuamos como tu equipo digital completo (desarrolladores, diseñadores UI/UX, especialistas en SEO, media buyers y expertos en IA). En lugar de asumir los altos costos fijos y la rigidez de contratar personal permanente, en SiteLabs pagas solo por lo que necesitas y exactamente el tiempo que lo necesitas, con un servicio 100% deducible y resultados desde el primer día.",
    },
    {
      question: "¿Cómo opera el modelo: Setup Inicial + Hosting y Mantenimiento Mensual?",
      answer:
        "Funciona de forma muy clara: 1) Inversión inicial de Setup (diseño y desarrollo a medida) para construir tu sitio web, tienda online o infraestructura de marca. 2) Plan mensual accesible que incluye tu hosting de alta velocidad, soporte técnico, modificaciones y ajustes mensuales continuos, y/o estrategias de marketing y SEO para que tu sitio nunca quede desactualizado.",
    },
    {
      question: "¿Existe algún plazo forzoso en los paquetes mensuales?",
      answer:
        "No exigimos plazos forzosos innecesarios. Trabajamos bajo un esquema de valor y resultados mensuales. Puedes pausar, escalar o ajustar el alcance de tu plan mensual de acuerdo al momento comercial de tu empresa.",
    },
  ],
  pilares: [
    {
      question: "¿Qué son los 3 Pilares de Soluciones de SiteLabs?",
      answer:
        "Organizamos nuestros servicios en: 1) Presencia e Identidad (Desarrollo web, branding, lonas, folletos y menús QR para restaurantes). 2) Atracción y Posicionamiento (SEO web, posicionamiento en Google Maps, Facebook Ads, Marketplaces y producción audiovisual). 3) Conversión y Automatización (Pasarelas de pago, WhatsApp Business estratégico e inteligencia artificial).",
    },
    {
      question: "¿Cómo funcionan las Tarjetas NFC/QR para posicionamiento en Google Maps?",
      answer:
        "Te entregamos tarjetas inteligentes físicas con chip NFC y código QR. Cuando un cliente visita tu negocio físico, solo acerca su smartphone a la tarjeta y se abre directamente la pantalla para dejar una reseña de 5 estrellas en tu perfil de Google Maps, disparando tu visibilidad local y atrayendo más clientes.",
    },
    {
      question: "¿Realizan diseño para lonas, folletos y empaques? ¿Incluye la impresión física?",
      answer:
        "Nosotros nos encargamos del diseño creativo y técnico en formato digital. Te entregamos todos los archivos finales en alta resolución (vectores, curvas, PDFs de imprenta y perfiles de color CMYK) preparados con las medidas exactas para que puedas llevarlos a imprimir a la imprenta o proveedor de tu preferencia.",
    },
  ],
  embudo: [
    {
      question: "¿En qué consiste el Diagnóstico Comercial Inicial y por qué es gratuito?",
      answer:
        "Es una llamada de 20 a 30 minutos donde evaluamos los canales comerciales y la presencia digital de tu negocio. No vendemos herramientas por vender: primero diagnosticamos tus cuellos de botella reales y determinamos con honestidad qué infraestructura necesitas (y cuál no debes pagar).",
    },
    {
      question: "¿Qué recibo después de la llamada de diagnóstico?",
      answer:
        "Recibes un plan de acción estratégico claro con los cuellos de botella detectados, la infraestructura Setup requerida y, si aplica, el paquete mensual recomendado con cotización transparente y sin letras chiquitas.",
    },
    {
      question: "¿Trabajan con empresas de cualquier estado de México y el extranjero?",
      answer:
        "Sí. Colaboramos con empresas en todo México, Estados Unidos, Latinoamérica y España de forma remota y transparente con comunicación directa vía WhatsApp, llamadas estratégicas y entregas puntuales.",
    },
  ],
  ia: [
    {
      question: "¿Cómo implementan Inteligencia Artificial para aumentar ventas?",
      answer:
        "Entrenamos asistentes de IA con la información y catálogo de tu empresa para calificar prospectos y agendar citas 24/7 de forma inmediata, evitando que pierdas ventas por demoras en la respuesta comercial.",
    },
    {
      question: "¿Cómo automatizan flujos operativos y conexión de datos?",
      answer:
        "Conectamos tu web, WhatsApp Business, pasarelas de cobro y CRM para que el registro de prospectos, cobros y notificaciones suceda en automático, ahorrando decenas de horas operativas a la semana.",
    },
  ],
};

export function FAQ({
  title = "Preguntas frecuentes",
  subtitle = "FAQ",
  categories = defaultCategories,
  faqData = defaultFaqData,
  className,
  ...props
}: FAQProps & React.HTMLAttributes<HTMLElement>) {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0] || "general");

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set([headerRef.current, ".faq-row-item"], { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Reveal Header
      if (headerRef.current) {
        tl.fromTo(
          headerRef.current,
          { opacity: 0, y: 24, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" },
        );
      }

      // Sequentially reveal FAQ rows
      tl.fromTo(
        ".faq-row-item",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power2.out",
        },
        "-=0.4",
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [selectedCategory]);

  return (
    <section ref={sectionRef} id="faq" className={cn("relative py-28", className)} {...props}>
      <div className="mx-auto max-w-4xl px-6">
        <div
          ref={headerRef}
          className="flex flex-col items-center justify-center text-center will-change-transform"
        >
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-primary">
            {subtitle}
          </span>
          <h2 className="mt-3 mb-8 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            {title}
          </h2>
        </div>

        <FAQTabs
          categories={categories}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
        />

        <div ref={listContainerRef} className="mx-auto mt-10 max-w-3xl space-y-3">
          {(faqData[selectedCategory] || []).map((faq, index) => (
            <FAQItem
              key={`${selectedCategory}-${index}`}
              id={`faq-${selectedCategory}-${index}`}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQTabs({
  categories,
  selected,
  setSelected,
}: {
  categories: Record<string, string>;
  selected: string;
  setSelected: (cat: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {Object.entries(categories).map(([key, label]) => {
        const isSelected = selected === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => setSelected(key)}
            data-cursor-hover
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer",
              isSelected
                ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-[1.02]"
                : "border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function FAQItem({ id, question, answer }: FAQItemData & { id: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn(
        "faq-row-item rounded-2xl border transition-all duration-300 overflow-hidden will-change-transform",
        isOpen
          ? "border-primary/45 bg-card/95 shadow-lg shadow-primary/5"
          : "border-border bg-card/35 hover:border-border/80 hover:bg-card/50",
      )}
    >
      <button
        type="button"
        id={`${id}-btn`}
        aria-controls={`${id}-content`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        data-cursor-hover
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors cursor-pointer"
      >
        <span
          className={cn(
            "text-base font-medium transition-colors sm:text-lg",
            isOpen
              ? "text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {question}
        </span>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
            isOpen
              ? "bg-primary/20 text-primary rotate-45 scale-105"
              : "bg-muted/40 text-muted-foreground rotate-0",
          )}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>

      {/* Accessible, ultra-smooth GPU Grid accordion */}
      <div
        id={`${id}-content`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-350 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "px-5 pb-5 pt-0 transition-transform duration-350 ease-out",
              isOpen ? "translate-y-0" : "-translate-y-1.5",
            )}
          >
            <p className="text-sm leading-relaxed text-muted-foreground border-t border-border/40 pt-3">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
