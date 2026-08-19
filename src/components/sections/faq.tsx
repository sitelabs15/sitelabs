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
  general: "General",
  desarrollo: "Desarrollo Web",
  branding: "Diseño & Branding",
  ia: "Inteligencia Artificial",
};

const defaultFaqData: Record<string, FAQItemData[]> = {
  general: [
    {
      question: "¿Cuánto tarda un proyecto?",
      answer:
        "Depende del alcance del proyecto. Un desarrollo web desde cero toma un máximo de 5 días, mientras que un proyecto de diseño gráfico está listo en 1 a 2 días, todo a partir de la fase de descubrimiento.",
    },
    {
      question: "¿Trabajan con empresas fuera de México?",
      answer:
        "Sí. Trabajamos en remoto con clientes de distintos países, con reuniones, seguimiento en tiempo real y entregas totalmente digitales.",
    },
    {
      question: "¿Cómo es el proceso de trabajo y pagos?",
      answer:
        "Comenzamos con una consulta de diagnóstico para definir objetivos. Definimos alcance y presupuesto transparente, se realiza un anticipo y comenzamos el desarrollo con entregas ágiles y total visibilidad.",
    },
    {
      question: "¿Ofrecen soporte después del lanzamiento?",
      answer:
        "Sí. Todos los proyectos incluyen garantía y soporte técnico post-lanzamiento, además de planes opcionales de mantenimiento y optimización continua para seguir mejorando tus resultados.",
    },
  ],
  desarrollo: [
    {
      question: "¿El sitio será rápido y optimizado para SEO?",
      answer:
        "Absolutamente. Desarrollamos con arquitectura moderna, cuidando los Core Web Vitals, tiempos de carga sub-segundo, accesibilidad y estructura técnica para posicionar y convertir.",
    },
    {
      question: "¿Puedo administrar el contenido de mi sitio?",
      answer:
        "Sí. Entregamos plataformas autoadministrables con paneles intuitivos para que tu equipo pueda actualizar textos, imágenes, productos y blogs sin depender de un programador.",
    },
    {
      question: "¿Integran pasarelas de pago y tiendas en línea?",
      answer:
        "Integramos pasarelas de pago seguras como Stripe, PayPal y procesadores locales con flujos de checkout optimizados para pagos únicos o suscripciones recurrentes.",
    },
  ],
  branding: [
    {
      question: "¿Qué incluye el servicio de Branding / Rebranding?",
      answer:
        "Incluye diseño o rediseño de logotipo, manual de identidad de marca completo, paleta de colores, tipografías, aplicaciones digitales y activos listos para producción.",
    },
    {
      question: "¿Realizan animaciones y renders 3D de productos?",
      answer:
        "Sí. Diseñamos renders 3D fotorrealistas de productos, motion graphics y microinteracciones para elevar la percepción visual de tu marca a nivel premium.",
    },
  ],
  ia: [
    {
      question: "¿Cómo funcionan los Agentes de IA para empresas?",
      answer:
        "Entrenamos asistentes de IA con la información y catálogo de tu empresa para responder dudas complejas, calificar prospectos y agendar citas 24/7 por WhatsApp o tu sitio web.",
    },
    {
      question: "¿Cómo aplican la inteligencia artificial en SiteLabs?",
      answer:
        "La usamos para acelerar procesos de desarrollo, análisis de datos y automatización, siempre supervisada y afinada por nuestro equipo de expertos para asegurar máxima calidad.",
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
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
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
        "-=0.4"
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [selectedCategory]);

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={cn("relative py-28", className)}
      {...props}
    >
      <div className="mx-auto max-w-4xl px-6">
        <div ref={headerRef} className="flex flex-col items-center justify-center text-center will-change-transform">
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
                : "border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function FAQItem({
  id,
  question,
  answer,
}: FAQItemData & { id: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn(
        "faq-row-item rounded-2xl border transition-all duration-300 overflow-hidden will-change-transform",
        isOpen
          ? "border-primary/45 bg-card/95 shadow-lg shadow-primary/5"
          : "border-border bg-card/35 hover:border-border/80 hover:bg-card/50"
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
            isOpen ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {question}
        </span>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
            isOpen ? "bg-primary/20 text-primary rotate-45 scale-105" : "bg-muted/40 text-muted-foreground rotate-0"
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
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className={cn(
            "px-5 pb-5 pt-0 transition-transform duration-350 ease-out",
            isOpen ? "translate-y-0" : "-translate-y-1.5"
          )}>
            <p className="text-sm leading-relaxed text-muted-foreground border-t border-border/40 pt-3">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
