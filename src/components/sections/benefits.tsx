import { useRef, useEffect, useState } from "react";
import {
  XCircle,
  CheckCircle2,
  Sparkles,
  Users,
  Clock,
  Coins,
  TrendingUp,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";
import { Btn } from "@/components/btn";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.38c0-4.54 3.7-8.24 8.25-8.24zm4.52 11.59c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.18-.54.06s-1.05-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.32z" />
    </svg>
  );
}

const traditionalPoints = [
  "Costo fijo permanente mes con mes, incluso en temporadas con pocos proyectos o baja demanda.",
  "Limitado a un solo perfil: Quien programa difícilmente es diseñador de interfaces o estratega digital.",
  "Tiempos y costos de capacitación prolongados antes de ver los primeros resultados reales.",
  "Gastos adicionales continuos en licencias de software profesional, herramientas y equipo de cómputo.",
  "Poca flexibilidad operativa cuando las prioridades y necesidades de tu negocio cambian.",
];

const sitelabsPoints = [
  "Paga solo por lo que necesitas y exactamente por el tiempo que lo requieres.",
  "Mucho más accesible, rentable y eficiente que contratar personal fijo.",
  "Todo un equipo multidisciplinario activo: Programadores, diseñadores UI/UX, expertos en SEO e IA.",
  "Flexibilidad total para escalar, ajustar o pausar tus requerimientos de acuerdo a tu negocio.",
  "Resultados de alto nivel desde el primer día con herramientas tecnológicas de vanguardia.",
];

const stats = [
  { to: 65, suffix: "%", label: "Ahorro frente a costos fijos tradicionales" },
  { to: 100, suffix: "%", label: "Flexibilidad en proyectos y tiempo" },
  { to: 3, suffix: " en 1", label: "Estrategia · Diseño · Tecnología" },
  { to: 100, suffix: "%", label: "Deducible como servicio profesional" },
];

function AnimatedStat({
  to,
  suffix = "",
  label,
  index,
}: {
  to: number;
  suffix?: string;
  label: string;
  index: number;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion() ? to : 0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (prefersReducedMotion()) {
      setDisplayValue(to);
      return;
    }

    const el = cardRef.current;
    if (!el) return;

    const counterObj = { val: 0 };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.to(counterObj, {
          val: to,
          duration: 1.5 + index * 0.1,
          ease: "power2.out",
          onUpdate: () => {
            setDisplayValue(Math.round(counterObj.val));
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [to, index]);

  return (
    <div ref={cardRef} className="stat-card-item text-center">
      <p className="text-3xl font-semibold text-primary sm:text-4xl font-mono">
        <span ref={numRef}>{displayValue}</span>
        <span>{suffix}</span>
      </p>
      <p className="mt-2 text-xs sm:text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleMaskRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const statsPanelRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(
          [
            labelRef.current,
            titleMaskRef.current,
            descRef.current,
            comparisonRef.current,
            statsPanelRef.current,
          ],
          { opacity: 1, y: 0, scale: 1, clipPath: "none" },
        );
        if (glowRef.current) {
          glowRef.current.style.opacity = "0.2";
        }
        return;
      }

      // 1. SECTION INTRO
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

      if (titleMaskRef.current) {
        introTl.fromTo(
          titleMaskRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power4.out" },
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

      // 2. COMPARISON CARDS STAGGER
      if (comparisonRef.current) {
        ScrollTrigger.create({
          trigger: comparisonRef.current,
          start: "top 85%",
          once: true,
          animation: gsap.fromTo(
            ".comparison-card-item",
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.15,
              ease: "power3.out",
            },
          ),
        });
      }

      // 3. STATS PANEL ENTRANCE
      if (statsPanelRef.current) {
        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: statsPanelRef.current,
            start: "top 85%",
            once: true,
          },
        });

        statsTl.fromTo(
          statsPanelRef.current,
          {
            opacity: 0,
            y: 30,
            scale: 0.98,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
          },
        );

        statsTl.fromTo(
          ".stat-card-item",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
          0.3,
        );
      }

      // 4. BACKGROUND GLOW
      if (glowRef.current && sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          animation: gsap.fromTo(
            glowRef.current,
            { opacity: 0, scale: 0.85 },
            { opacity: 0.28, scale: 1, ease: "none" },
          ),
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="beneficios" className="relative py-28 overflow-hidden">
      {/* Background Soft Low-Opacity Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-12 h-[500px] w-[800px] -translate-x-1/2 rounded-full blur-[150px] opacity-0 mix-blend-screen"
        style={{
          background: "radial-gradient(circle, rgba(255,122,0,0.22) 0%, transparent 70%)",
          willChange: "opacity, transform",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            ref={labelRef}
            className="text-xs font-semibold text-primary uppercase tracking-widest"
          >
            Propuesta de Valor · Ventajas SiteLabs
          </p>
          <h2
            ref={titleMaskRef}
            className="mt-3 text-4xl font-bold tracking-tight text-gradient sm:text-5xl will-change-transform"
          >
            Paga solo por lo que necesitas, solo por el{" "}
            <span className="relative inline-block highlight-orange font-bold">
              tiempo que lo necesitas
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
          <p ref={descRef} className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Una alternativa mucho más accesible, ágil y rentable que contratar personal fijo. Obtén
            un equipo multidisciplinario de alto nivel que se adapta exactamente al momento y
            necesidades de tu empresa.
          </p>
        </div>

        {/* 2-Column Comparison Layout */}
        <div ref={comparisonRef} className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: Personal Fijo Tradicional */}
          <div className="comparison-card-item rounded-3xl border border-border/80 bg-card/60 p-8 backdrop-blur-xl transition-all duration-300 hover:border-border opacity-0 will-change-transform">
            <div className="flex items-center gap-3 border-b border-border/60 pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-muted-foreground">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  El Esquema Tradicional
                </span>
                <h3 className="text-xl font-bold text-foreground">Contratar Personal Fijo</h3>
              </div>
            </div>

            <ul className="mt-6 space-y-4">
              {traditionalPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <XCircle className="mt-1 h-5 w-5 shrink-0 text-muted-foreground/70" />
                  <span className="text-sm leading-relaxed text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-border/60 bg-surface/50 p-4 text-center">
              <p className="text-xs font-semibold text-muted-foreground">
                Gastos fijos continuos, curva de adaptación y poca flexibilidad.
              </p>
            </div>
          </div>

          {/* Card 2: SiteLabs (Flexible y Accesible) */}
          <div className="comparison-card-item relative overflow-hidden rounded-3xl border border-primary/50 bg-card/90 p-8 shadow-[0_0_50px_-15px_rgba(255,122,0,0.3)] backdrop-blur-2xl transition-all duration-300 hover:border-primary opacity-0 will-change-transform">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-border/80 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    La Ventaja SiteLabs
                  </span>
                  <h3 className="text-xl font-bold text-foreground">Tu Equipo Digital a Medida</h3>
                </div>
              </div>
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary">
                100% Flexible
              </span>
            </div>

            <ul className="mt-6 space-y-4">
              {sitelabsPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/90 font-medium">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-4">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold text-primary">
                  Proyectos Setup + Acompañamiento Flexible
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Inviertes únicamente en lo que genera impacto y retorno directo.
                </p>
              </div>
              <Btn
                as="a"
                href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20para%20mi%20empresa"
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="shrink-0 shadow-md"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Agendar Consulta</span>
              </Btn>
            </div>
          </div>
        </div>

        {/* Stats Metrics Panel */}
        <div
          ref={statsPanelRef}
          className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card/80 p-8 backdrop-blur-xl lg:grid-cols-4 opacity-0 will-change-transform"
        >
          {stats.map((s, idx) => (
            <AnimatedStat key={s.label} to={s.to} suffix={s.suffix} label={s.label} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
