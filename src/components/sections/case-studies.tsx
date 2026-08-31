import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Sparkles,
  ArrowRight,
  Zap,
  Gauge,
  Bot,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Clock,
  Layers,
  Palette,
  Globe,
  CreditCard,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";
import caseCard1 from "@/assets/casos de exito/tarjeta1.png";
import caseCard2 from "@/assets/casos de exito/tarjeta2.png";
import caseCard3 from "@/assets/casos de exito/tarjeta3.png";

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Interactive Live Chat Demo State for Bento Card 3
  const [activeChatIndex, setActiveChatIndex] = useState(0);

  const chatScenarios = [
    {
      user: "Hola, ¿tienen disponibilidad para atender un proyecto web esta semana?",
      bot: "¡Hola! Sí, nuestro equipo puede iniciar tu sprint técnico este lunes. ¿Te gustaría agendar una llamada de 20 min o iniciar tu diagnóstico gratuito?",
      tag: "Calificación Inmediata 24/7",
    },
    {
      user: "¿Cómo automatizo el cobro con tarjeta y envío de tickets en mi tienda?",
      bot: "Integramos Stripe y SPEI con checkout en 1 paso y conectamos la confirmación automática a WhatsApp al instante.",
      tag: "Cobros sin Fricción",
    },
    {
      user: "¿Pueden optimizar el perfil de Google Maps para que aparezca en el mapa local?",
      bot: "Totalmente. Optimizamos SEO local y te entregamos tarjetas inteligentes NFC/QR para captar reseñas 5 estrellas en mostrador.",
      tag: "Google Maps & Reseñas",
    },
  ];

  useEffect(() => {
    const chatInterval = setInterval(() => {
      setActiveChatIndex((prev) => (prev + 1) % chatScenarios.length);
    }, 4500);
    return () => clearInterval(chatInterval);
  }, [chatScenarios.length]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set([labelRef.current, titleRef.current, descRef.current, ".bento-item"], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      // SECTION INTRO TIMELINE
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
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        );
      }

      if (titleRef.current) {
        introTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power4.out" },
          "-=0.4",
        );
      }

      if (descRef.current) {
        introTl.fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.5",
        );
      }

      // BENTO CARDS REVEAL
      const bentoCards = gsap.utils.toArray<HTMLElement>(".bento-item");
      ScrollTrigger.batch(bentoCards, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          batch.forEach((card, i) => {
            gsap.fromTo(
              card,
              { opacity: 0, y: 35, scale: 0.97 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out",
              },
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
    <section ref={sectionRef} id="casos" className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p ref={labelRef} className="text-sm font-medium text-primary uppercase tracking-wider">
            Casos de Éxito & Métricas de Impacto
          </p>
          <h2
            ref={titleRef}
            className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl will-change-transform"
          >
            Resultados reales que{" "}
            <span className="relative inline-block highlight-orange font-bold">
              multiplican ventas
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
          <p ref={descRef} className="mt-4 text-lg text-muted-foreground leading-relaxed">
            No medimos el éxito en líneas de código, sino en resultados comerciales: velocidad de
            carga extrema, autoridad de marca y automatización de clientes potenciales.
          </p>
        </div>

        {/* BENTO GRID */}
        <div ref={gridRef} className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* CARD 1 (Hero Case: Meraki Studio - Span 2 cols) */}
          <div className="bento-item group relative lg:col-span-2 overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card/95 via-surface/90 to-card p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-primary/50 transition-all duration-500 opacity-0 will-change-transform flex flex-col justify-between">
            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary uppercase tracking-wider">
                  <Globe className="h-3.5 w-3.5" />
                  Arquitectura Web & Captación B2B
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Caso de Éxito · Meraki Studio
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl sm:text-5xl font-black text-foreground tracking-tight text-gradient-orange">
                      +42%
                    </span>
                    <span className="text-sm font-semibold text-foreground leading-tight">
                      Incremento en conversión de prospectos
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Rediseño y desarrollo a medida con React y TypeScript. Reemplazamos una
                    plataforma lenta por una experiencia visual inmersiva con velocidad sub-segundo
                    y embudo directo de cotizaciones.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground flex items-center gap-1.5">
                      <Zap className="h-3.5 w-3.5 text-primary" />
                      Carga en 0.7s
                    </span>
                    <span className="rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      Lighthouse 99/100
                    </span>
                    <span className="rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-primary" />
                      Embudo a WhatsApp
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-2xl">
                  <img
                    src={caseCard1}
                    alt="Meraki Studio Web Platform"
                    className="h-56 sm:h-64 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
              <span className="text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                Infraestructura propia sin plantillas genéricas
              </span>
              <a
                href="/proyectos"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover transition-colors"
              >
                <span>Ver proyecto completo</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* CARD 2 (Performance & Core Web Vitals HUD) */}
          <div className="bento-item group relative overflow-hidden rounded-3xl border border-border/80 bg-card/90 p-6 sm:p-7 backdrop-blur-xl shadow-xl hover:border-primary/50 transition-all duration-500 opacity-0 will-change-transform flex flex-col justify-between">
            <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-primary/10 blur-2xl" />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                  <Gauge className="h-3.5 w-3.5" />
                  Rendimiento Extremo
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">Core Web Vitals</span>
              </div>

              <div className="mt-6 flex items-center justify-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-primary/20 bg-surface/80 shadow-lg shadow-primary/10">
                  <div className="text-center">
                    <span className="text-3xl font-extrabold text-foreground tracking-tight">
                      99
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-primary font-bold">
                      Lighthouse
                    </span>
                  </div>
                </div>
              </div>

              {/* Speed Comparison Bars */}
              <div className="mt-6 space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-foreground flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-primary" />
                      Sitios SiteLabs
                    </span>
                    <span className="text-primary font-mono">0.7s (Sub-segundo)</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface border border-border">
                    <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-primary to-orange-400" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-muted-foreground mb-1">
                    <span>Web promedio / Plantillas</span>
                    <span className="font-mono">4.2s (Lento)</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface border border-border">
                    <div className="h-full w-[28%] rounded-full bg-muted-foreground/40" />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-muted-foreground leading-relaxed border-t border-border/50 pt-3.5">
              Tiempos de carga ultra-rápidos que posicionan mejor en Google y reducen el rebote de
              visitantes.
            </p>
          </div>

          {/* CARD 3 (Live AI Chat & Automation Widget) */}
          <div className="bento-item group relative overflow-hidden rounded-3xl border border-[rgba(138,63,252,0.35)] bg-card/90 p-6 sm:p-7 backdrop-blur-xl shadow-xl hover:border-[#8A3FFC]/60 transition-all duration-500 opacity-0 will-change-transform flex flex-col justify-between">
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-[#8A3FFC]/15 blur-3xl" />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8A3FFC]/40 bg-[#8A3FFC]/15 px-2.5 py-1 text-xs font-bold text-[#8A3FFC]">
                  <Bot className="h-3.5 w-3.5 animate-pulse" />
                  Automatización & IA 24/7
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">Demo en Vivo</span>
              </div>

              {/* Chat Simulation Box */}
              <div className="mt-5 space-y-3 rounded-2xl border border-border/80 bg-surface/90 p-4 shadow-inner">
                <div className="flex items-start gap-2.5">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface border border-border text-[10px] font-bold text-muted-foreground">
                    Tú
                  </div>
                  <div className="rounded-xl rounded-tl-none bg-surface/80 border border-border/60 px-3 py-2 text-xs text-foreground/90">
                    {chatScenarios[activeChatIndex].user}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8A3FFC] text-white text-[10px]">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="rounded-xl rounded-tl-none bg-[#8A3FFC]/15 border border-[#8A3FFC]/30 px-3 py-2 text-xs text-foreground">
                    <p>{chatScenarios[activeChatIndex].bot}</p>
                    <span className="mt-1.5 inline-block text-[10px] font-mono text-[#8A3FFC] font-semibold">
                      ⚡ Respuesta en 0.2s · {chatScenarios[activeChatIndex].tag}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5">
              <span className="text-xs font-bold text-[#8A3FFC]">
                -75% Tiempo de Cierre Comercial
              </span>
              <span className="text-xs text-muted-foreground">Cero fuga de prospectos</span>
            </div>
          </div>

          {/* CARD 4 (Rebranding & Authority: Arcade / Retail Case) */}
          <div className="bento-item group relative lg:col-span-2 overflow-hidden rounded-3xl border border-border/80 bg-card/90 p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-primary/50 transition-all duration-500 opacity-0 will-change-transform flex flex-col justify-between">
            <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/15 transition-all duration-500" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary uppercase tracking-wider">
                  <Palette className="h-3.5 w-3.5" />
                  Estrategia de Marca & E-Commerce
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Caso de Autoridad · Arcade & Retail
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-2xl order-2 lg:order-1">
                  <img
                    src={caseCard2}
                    alt="Rebranding & E-Commerce Case"
                    className="h-56 sm:h-64 w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl sm:text-5xl font-black text-foreground tracking-tight text-gradient-orange">
                      +65%
                    </span>
                    <span className="text-sm font-semibold text-foreground leading-tight">
                      Elevación en percepción de valor comercial
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Transformación de una identidad obsoleta a un sistema de marca institucional con
                    catálogo estructurado y pasarelas integradas para cobrar precios más altos en su
                    sector.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      Brandbook & Identidad
                    </span>
                    <span className="rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground flex items-center gap-1.5">
                      <CreditCard className="h-3.5 w-3.5 text-primary" />
                      Pasarelas Stripe/SPEI
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
              <span className="text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                Posicionamiento premium y credibilidad inmediata
              </span>
              <a
                href="/proyectos"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover transition-colors"
              >
                <span>Explorar proyectos</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-8 backdrop-blur-xl">
          <div>
            <h3 className="text-xl font-bold text-foreground">
              ¿Quieres resultados similares en tu empresa?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Descubre en 2 minutos qué combinación de servicios impulsará el crecimiento de tu
              negocio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="/cuestionario"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-hover hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Iniciar Diagnóstico Gratuito</span>
            </a>

            <a
              href="/proyectos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:text-foreground cursor-pointer"
            >
              <span>Ver portafolio de proyectos</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
