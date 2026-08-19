import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Sparkles,
  ChevronDown,
  ArrowRight,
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";
import caseCard1 from "@/assets/casos de exito/tarjeta1.png";
import caseCard2 from "@/assets/casos de exito/tarjeta2.png";
import caseCard3 from "@/assets/casos de exito/tarjeta3.png";

const cases = [
  {
    img: caseCard1,
    category: "Arquitectura Digital · Sitios Web Premium",
    title: "Presencia web de alto rendimiento y conversión",
    problem: "Sitios lentos, plantillas genéricas y falta de optimización móvil que frenan las ventas.",
    solution: "Desarrollo a medida con stack moderno (React/TypeScript), tiempos de carga sub-segundo y diseño UI/UX centrado en convertir.",
    results: ["+40% Retención", "Carga < 1s", "100% Responsive"],
  },
  {
    img: caseCard2,
    category: "Branding & Motion · Identidad Visual",
    title: "Identidad visual y contenido que conecta",
    problem: "Marcas con identidad inconsistente o desactualizada que no generan confianza en su público objetivo.",
    solution: "Branding estratégico, sistemas de diseño completos, motion graphics y producción multimedia para posicionar marcas líderes.",
    results: ["+65% Engagement", "Brand Book Completo", "Assets Listos"],
  },
  {
    img: caseCard3,
    category: "Ecosistema Digital 360° · Todo Incluido",
    title: "Todo lo necesario para tu presencia digital",
    problem: "Gestionar múltiples proveedores para imágenes, videos, pasarelas de pago y desarrollo entorpece el lanzamiento.",
    solution: "Solución integral: diseño visual, mockups, producción multimedia, procesadores de pago e infraestructura lista para vender.",
    results: ["Ecosistema 360°", "Pagos Integrados", "Assets Multimedia Premium"],
  },
];

const servicesList = [
  { name: "Sitio Web", icon: Globe, category: "Sitios Web" },
  { name: "Branding / Rebranding", icon: Palette, category: "Branding" },
  { name: "Video", icon: Video, category: "Branding" },
  { name: "Animación", icon: Clapperboard, category: "Branding" },
  { name: "Email Marketing", icon: Mail, category: "Sitios Web" },
  { name: "Publicidad Digital", icon: Megaphone, category: "Branding" },
  { name: "Redacción Publicitaria", icon: PenLine, category: "Branding" },
  { name: "Campañas", icon: Rocket, category: "Branding" },
  { name: "Renders de Productos", icon: Box, category: "Branding" },
  { name: "Tiendas en Línea", icon: ShoppingCart, category: "E-Commerce" },
  { name: "Pasarelas de Pago", icon: CreditCard, category: "E-Commerce" },
  { name: "Blogs Web", icon: BookOpen, category: "Sitios Web" },
];

function CaseCardItem({
  caseItem,
  index,
}: {
  caseItem: typeof cases[0];
  index: number;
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
      const moveX = (e.clientX - rect.left - rect.width / 2) * -0.025;
      const moveY = (e.clientY - rect.top - rect.height / 2) * -0.025;
      imgRef.current.style.transform = `scale(1.04) translate3d(${moveX}px, ${moveY}px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1) translate3d(0, 0, 0)";
    }
  };

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;

    const el = cardRef.current;
    if (!el) return;

    const fromX = index % 2 === 0 ? -32 : 32;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });

    // Card entrance
    tl.fromTo(
      el,
      { opacity: 0, y: 35, x: fromX },
      { opacity: 1, y: 0, x: 0, duration: 0.9, ease: "power3.out" }
    );

    // Tags fast stagger
    const tagElements = el.querySelectorAll(".case-tag-item");
    if (tagElements.length > 0) {
      tl.fromTo(
        tagElements,
        { opacity: 0, scale: 0.92, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" },
        "-=0.4"
      );
    }

    // Differential image scroll depth parallax (desktop only)
    if (isDesktopPointer() && imgRef.current) {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
        animation: gsap.fromTo(
          imgRef.current,
          { y: -15 },
          { y: 15, ease: "none" }
        ),
      });
    }
  }, [index]);

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="case-card-article group relative grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-border bg-card/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 lg:grid-cols-2 lg:p-8 opacity-0 will-change-transform"
    >
      {/* Reactive Spotlight Glow */}
      {mousePos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 122, 0, 0.15), transparent 70%)`,
          }}
        />
      )}

      {/* Image Container with masked border */}
      <div className="relative z-10 overflow-hidden rounded-2xl border border-border/80 bg-surface">
        <img
          ref={imgRef}
          src={caseItem.img}
          alt={`Caso de éxito ${caseItem.title}`}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform"
        />
      </div>

      {/* Text Info */}
      <div className="relative z-10 flex flex-col justify-center">
        <span className="text-xs uppercase tracking-widest text-primary font-semibold">
          {caseItem.category}
        </span>
        <h3 className="mt-2 flex items-center gap-2 text-2xl font-semibold text-foreground tracking-tight group-hover:text-foreground">
          <span>{caseItem.title}</span>
          <ArrowUpRight className="h-5 w-5 text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
        </h3>
        <div className="mt-5 space-y-3 text-sm">
          <p className="text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Problema. </span>
            {caseItem.problem}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Solución. </span>
            {caseItem.solution}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {caseItem.results.map((r) => (
            <span
              key={r}
              className="case-tag-item rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary shadow-sm"
            >
              {r}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function CaseStudies() {
  const [showMoreResults, setShowMoreResults] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaBtnRef = useRef<HTMLButtonElement>(null);

  // Magnetic CTA Button Interaction (Desktop)
  const handleCtaMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDesktopPointer() || prefersReducedMotion()) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    btn.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
  };

  const handleCtaMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "translate3d(0, 0, 0) scale(1)";
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set([labelRef.current, titleRef.current], { opacity: 1, y: 0 });
        return;
      }

      // SECTION INTRO
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (labelRef.current) {
        introTl.fromTo(
          labelRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );
      }

      if (titleRef.current) {
        introTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power4.out" },
          "-=0.4"
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p ref={labelRef} className="text-sm font-medium text-primary">
            Casos de éxito
          </p>
          <h2
            ref={titleRef}
            className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl will-change-transform"
          >
            <span className="relative inline-block highlight-orange font-bold">
              Resultados
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            que hablan por sí solos
          </h2>
        </div>

        {/* Case Study Cards */}
        <div className="mt-14 space-y-6">
          {cases.map((c, idx) => (
            <CaseCardItem key={c.title} caseItem={c} index={idx} />
          ))}
        </div>

        {/* Botón Magnético para ver más resultados */}
        <div className="mt-12 flex justify-center">
          <button
            ref={ctaBtnRef}
            type="button"
            onClick={() => setShowMoreResults(!showMoreResults)}
            onMouseMove={handleCtaMouseMove}
            onMouseLeave={handleCtaMouseLeave}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-[0_0_30px_rgba(255,122,0,0.4)] transition-transform duration-200 ease-out cursor-pointer will-change-transform"
          >
            <span>{showMoreResults ? "Ocultar resultados" : "Ver más resultados"}</span>
            <ChevronDown
              className={cn(
                "h-5 w-5 transition-transform duration-300",
                showMoreResults && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Lista desplegable de Proyectos por Categoría (GPU-friendly transition) */}
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-400 ease-in-out",
            showMoreResults ? "grid-rows-[1fr] opacity-100 mt-12 pt-8 border-t border-border/60" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="text-center max-w-xl mx-auto mb-10">
              <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                Proyectos hechos por Sitelabs
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Explora nuestros proyectos y soluciones especializadas por cada categoría de servicio.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {servicesList.map((service) => (
                <a
                  key={service.name}
                  href={`/proyectos?categoria=${encodeURIComponent(service.category)}`}
                  className="group relative flex items-center justify-between p-5 rounded-2xl border border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      Ver proyectos de {service.name}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                </a>
              ))}
            </div>

            {/* Botón a la subpágina de proyectos */}
            <div className="mt-10 flex justify-center">
              <a
                href="/proyectos"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-primary/40 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground font-semibold shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Ver página de proyectos</span>
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
