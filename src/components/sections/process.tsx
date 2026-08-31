import { useState, useRef, useEffect } from "react";
import {
  Search,
  Compass,
  Rocket,
  ShieldCheck,
  FolderKanban,
  Sparkles,
  ArrowRight,
  TrendingUp,
  LineChart,
  FileText,
} from "lucide-react";
import { Btn } from "@/components/btn";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";

interface Phase {
  id: string;
  phaseNum: string;
  title: string;
  desc: string;
  icon: typeof Search;
  chips: string[];
  nodeLabel: string;
}

const PHASES: Phase[] = [
  {
    id: "diagnostico",
    phaseNum: "FASE 01 · SIN COSTO",
    title: "01. Diagnóstico Inicial Gratuito",
    desc: "Programa una llamada breve de 20-30 minutos o completa el formulario web para entender a fondo el reto comercial de tu empresa, evaluar tus canales actuales y detectar fugas de clientes.",
    icon: Search,
    chips: ["Llamada 1 a 1 Gratuita", "Detección de Retos Comerciales", "Evaluación de Fugas"],
    nodeLabel: "01. Diagnóstico",
  },
  {
    id: "setup",
    phaseNum: "FASE 02 · SETUP & CONSTRUCCIÓN",
    title: "02. Auditoría y Setup de Infraestructura",
    desc: "Inversión inicial de desarrollo. Construcción de tu espacio propio en internet y cimientos digitales: desarrollo web de alta conversión, identidad de marca, pasarelas de pago y catálogos.",
    icon: Compass,
    chips: ["Desarrollo Web & E-commerce", "Identidad & Branding", "Setup Inicial"],
    nodeLabel: "02. Setup Base",
  },
  {
    id: "crecimiento",
    phaseNum: "FASE 03 · PLAN MENSUAL",
    title: "03. Hosting, Mantenimiento & Crecimiento",
    desc: "Plan mensual flexible que cubre tu hosting de alta velocidad, modificaciones y ajustes mensuales, soporte técnico, SEO y pauta publicitaria para mantener tu sitio siempre activo.",
    icon: Rocket,
    chips: ["Hosting de Alta Velocidad", "Modificaciones Mensuales", "Soporte & Crecimiento"],
    nodeLabel: "03. Mantenimiento",
  },
];

export function Process() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activePhase = PHASES[activeStepIndex] || PHASES[0];

  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sideCardRef = useRef<HTMLDivElement>(null);
  const sideHubRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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
            ".process-step-item",
            ctaRef.current,
            sideCardRef.current,
          ],
          { opacity: 1, y: 0, scale: 1 },
        );
        if (progressBarRef.current) {
          progressBarRef.current.style.height = "100%";
        }
        return;
      }

      // 1. SECTION INTRO REVEAL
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
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        );
      }

      if (titleRef.current) {
        introTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 32, filter: "blur(8px)" },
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

      // 2. TIMELINE PROGRESS LINE SCRUB
      if (timelineContainerRef.current && progressBarRef.current) {
        ScrollTrigger.create({
          trigger: timelineContainerRef.current,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.3,
          animation: gsap.fromTo(
            progressBarRef.current,
            { height: "0%" },
            { height: "100%", ease: "none" },
          ),
        });
      }

      // 3. STEP BY STEP SCROLL REVEAL & AUTO-ACTIVATION
      const stepElements = gsap.utils.toArray<HTMLElement>(".process-step-item");

      stepElements.forEach((el, index) => {
        // Entrance animation
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          animation: gsap.fromTo(
            el,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          ),
        });

        // Trigger active state smoothly while scrolling
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveStepIndex(index),
          onEnterBack: () => setActiveStepIndex(index),
        });
      });

      // 4. SIDE CARD PARALLAX DEPTH (Desktop)
      if (!isMobile && sideCardRef.current && sideHubRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
          animation: gsap.to(sideCardRef.current, {
            y: -30,
            ease: "none",
          }),
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
          animation: gsap.to(sideHubRef.current, {
            y: -15,
            ease: "none",
          }),
        });
      }

      // 5. BOTTOM CTA REVEAL ON FINAL STEP
      if (ctaRef.current) {
        ScrollTrigger.create({
          trigger: ctaRef.current,
          start: "top 90%",
          once: true,
          animation: gsap.fromTo(
            ctaRef.current,
            { opacity: 0, y: 20, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" },
          ),
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="proceso" className="relative py-28 overflow-hidden">
      {/* Background glow ambient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px] opacity-20 bg-primary/30"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            ref={labelRef}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            <span>Metodología · El Embudo SiteLabs</span>
          </div>

          <h2
            ref={titleRef}
            className="mt-4 text-4xl font-bold tracking-tight text-gradient sm:text-5xl"
          >
            De la evaluación inicial al{" "}
            <span className="relative inline-block highlight-orange font-bold">
              crecimiento
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            continuo.
          </h2>
          <p ref={descRef} className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Un modelo claro en 3 etapas: Diagnóstico sin costo para evaluar retos comerciales,
            Proyecto Setup para construir tu infraestructura digital y Paquetes Mensuales para
            operar como tu departamento digital externo.
          </p>
        </div>

        {/* Two-Column Process Layout */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Vertical Timeline Steps */}
          <div ref={timelineContainerRef} className="relative lg:col-span-7 space-y-7">
            {/* Vertical Connecting Line Track */}
            <div aria-hidden="true" className="absolute left-6 top-8 bottom-8 w-0.5 bg-border/60" />
            {/* Animated Progressive Orange Line */}
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="absolute left-6 top-8 w-0.5 bg-gradient-to-b from-primary via-orange-400 to-primary rounded-full shadow-[0_0_12px_rgba(255,122,0,0.6)]"
              style={{ height: "0%" }}
            />

            {PHASES.map((phase, idx) => {
              const isActive = activeStepIndex === idx;
              const IconComp = phase.icon;

              return (
                <div
                  key={phase.id}
                  onClick={() => setActiveStepIndex(idx)}
                  onMouseEnter={() => setActiveStepIndex(idx)}
                  className={cn(
                    "process-step-item group relative flex items-start gap-5 rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer border opacity-0 will-change-transform",
                    isActive
                      ? "border-primary/40 bg-card/90 shadow-[0_0_30px_-10px_rgba(255,122,0,0.25)] backdrop-blur-xl"
                      : "border-transparent bg-card/30 hover:bg-card/60 hover:border-border/60",
                  )}
                  data-cursor-hover
                >
                  {/* Icon Badge on Timeline */}
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 shadow-md",
                      isActive
                        ? "bg-gradient-to-br from-primary to-orange-600 text-primary-foreground shadow-[0_0_20px_rgba(255,122,0,0.5)] scale-105"
                        : "bg-surface border border-border/80 text-muted-foreground group-hover:text-foreground group-hover:border-primary/30",
                    )}
                  >
                    <IconComp className="h-5 w-5" />
                  </div>

                  {/* Content Info */}
                  <div className="flex-1">
                    <span
                      className={cn(
                        "text-[11px] font-bold uppercase tracking-wider transition-colors duration-200",
                        isActive ? "text-primary font-extrabold" : "text-muted-foreground/70",
                      )}
                    >
                      {phase.phaseNum}
                    </span>
                    <h3
                      className={cn(
                        "mt-1 text-xl font-bold tracking-tight transition-colors duration-200",
                        isActive ? "text-foreground" : "text-foreground/80",
                      )}
                    >
                      {phase.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed transition-opacity duration-200",
                        isActive
                          ? "text-muted-foreground opacity-100"
                          : "text-muted-foreground/80 opacity-80",
                      )}
                    >
                      {phase.desc}
                    </p>

                    {/* Pill Chips */}
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {phase.chips.map((chip) => (
                        <span
                          key={chip}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium border transition-all duration-200",
                            isActive
                              ? "border-primary/40 bg-primary/10 text-primary"
                              : "border-border/60 bg-surface/60 text-muted-foreground",
                          )}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom CTA Buttons */}
            <div
              ref={ctaRef}
              className="pt-3 pl-3 flex flex-wrap items-center gap-3.5 opacity-0 will-change-transform"
            >
              <Btn
                as="a"
                href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20reservar%20una%20consultor%C3%ADa%20para%20mi%20empresa"
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full sm:w-auto shadow-lg hover:shadow-[0_0_30px_-5px_rgba(255,122,0,0.6)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Reservar consultoría</span>
                <ArrowRight className="h-4 w-4" />
              </Btn>

              <Btn
                as="a"
                href="/cuestionario"
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto border-[#8A3FFC]/40 bg-[#8A3FFC]/15 text-[#8A3FFC] hover:bg-[#8A3FFC] hover:text-white hover:border-[#8A3FFC] shadow-lg hover:shadow-[0_0_30px_-5px_rgba(138,63,252,0.45)] transition-all duration-300 hover:scale-[1.02]"
              >
                <FileText className="h-4 w-4" />
                <span>Llenar formulario gratuito</span>
              </Btn>
            </div>
          </div>

          {/* Right Column: Interactive Diagram Card Hub */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div
              ref={sideCardRef}
              className="relative rounded-3xl border border-primary/30 bg-card/90 p-6 sm:p-8 shadow-[0_0_50px_-15px_rgba(255,122,0,0.25)] backdrop-blur-2xl will-change-transform"
            >
              {/* Top Diagram Node Pills (3 Pillars) */}
              <div className="grid grid-cols-3 gap-2 text-center">
                {PHASES.map((p, idx) => {
                  const isNodeActive = activeStepIndex === idx;
                  const NodeIcon = p.icon;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-[11px] font-semibold transition-all duration-300 cursor-pointer",
                        isNodeActive
                          ? "border-primary bg-primary/20 text-primary shadow-[0_0_15px_rgba(255,122,0,0.4)] scale-105"
                          : "border-border/60 bg-surface/80 text-muted-foreground hover:border-primary/30 hover:text-foreground",
                      )}
                    >
                      <NodeIcon className="h-4 w-4" />
                      <span className="truncate w-full">{p.nodeLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Connecting Tree Lines (SVG for 3 nodes) */}
              <div className="relative h-12 w-full my-2" aria-hidden="true">
                <svg className="h-full w-full stroke-primary/40" viewBox="0 0 300 48" fill="none">
                  <path d="M 50 0 L 50 16 Q 50 24 75 24 L 150 24" strokeWidth="1.5" />
                  <path d="M 150 0 L 150 24" strokeWidth="1.5" />
                  <path d="M 250 0 L 250 16 Q 250 24 225 24 L 150 24" strokeWidth="1.5" />
                  <path
                    d="M 150 24 L 150 48"
                    strokeWidth="2"
                    stroke="#ff7a00"
                    className="animate-pulse"
                  />
                </svg>
              </div>

              {/* Central Process Hub Box */}
              <div
                ref={sideHubRef}
                className="relative rounded-2xl border border-border/80 bg-surface/90 p-6 backdrop-blur-xl text-center space-y-5 shadow-inner will-change-transform"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  <span>Metodología SiteLabs B2B</span>
                </div>

                {/* Sub Nodes Flow */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs font-medium text-foreground">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span>Cero riesgo de inversión</span>
                  </div>

                  <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs font-medium text-foreground">
                    <TrendingUp className="h-4 w-4 text-amber-400" />
                    <span>Máximo retorno (ROI)</span>
                  </div>
                </div>

                {/* Active Phase Dynamic Highlight Card */}
                <div
                  key={activePhase.id}
                  className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-b from-primary/20 to-primary/5 p-5 text-center shadow-lg transition-all duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 -left-12 h-28 w-28 rounded-full bg-primary/20 blur-2xl pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                      <activePhase.icon className="h-6 w-6" />
                    </div>
                    <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {activePhase.phaseNum} En Ejecución
                    </span>
                    <h4 className="mt-1 text-base font-bold text-foreground">
                      {activePhase.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {activePhase.desc}
                    </p>
                  </div>

                  {/* Concentric Glow Indicator */}
                  <div className="mt-4 flex justify-center items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                    <span className="text-[11px] font-mono font-bold text-primary">
                      ESTRATEGIA VALIDADA SITELABS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
