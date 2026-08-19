import { useRef, useEffect, useState } from "react";
import { TrendingUp, Sparkles, Search, Gauge, Layers, Cpu } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";

const benefits = [
  { icon: TrendingUp, title: "Mayor conversión", desc: "Cada elemento diseñado para guiar a la acción." },
  { icon: Sparkles, title: "Mejor experiencia", desc: "Interacciones fluidas que generan confianza." },
  { icon: Search, title: "SEO técnico", desc: "Estructura optimizada para posicionar y crecer." },
  { icon: Gauge, title: "Velocidad", desc: "Core Web Vitals cuidados hasta el último byte." },
  { icon: Layers, title: "Escalabilidad", desc: "Arquitectura preparada para crecer contigo." },
  { icon: Cpu, title: "Automatización", desc: "Procesos con IA que ahorran tiempo real." },
];

const stats = [
  { to: 98, suffix: "", label: "Puntaje Lighthouse promedio" },
  { to: 3, suffix: "x", label: "Aumento medio en conversión" },
  { to: 40, suffix: "+", label: "Productos digitales lanzados" },
  { to: 100, suffix: "%", label: "Enfoque en resultados" },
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
      <p className="text-4xl font-semibold text-primary sm:text-5xl font-mono">
        <span ref={numRef}>{displayValue}</span>
        <span>{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleMaskRef = useRef<HTMLHeadingElement>(null);
  const benefitsGridRef = useRef<HTMLDivElement>(null);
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
            ".benefit-item",
            statsPanelRef.current,
          ],
          { opacity: 1, y: 0, scale: 1, clipPath: "none" }
        );
        if (glowRef.current) {
          glowRef.current.style.opacity = "0.2";
        }
        return;
      }

      // 1. SECTION INTRO WITH CLIP-PATH MASK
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

      if (titleMaskRef.current) {
        introTl.fromTo(
          titleMaskRef.current,
          {
            opacity: 0,
            y: 28,
            clipPath: "inset(100% 0% 0% 0%)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: "power4.out",
          },
          "-=0.4"
        );
      }

      // 2. BENEFIT PILLARS STAGGER
      if (benefitsGridRef.current) {
        ScrollTrigger.create({
          trigger: benefitsGridRef.current,
          start: "top 85%",
          once: true,
          animation: gsap.fromTo(
            ".benefit-item",
            { opacity: 0, y: 28, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
            }
          ),
        });
      }

      // 3. STATS PANEL ENTRANCE & SINGLE BORDER GLOW SWEEP
      if (statsPanelRef.current) {
        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: statsPanelRef.current,
            start: "top 85%",
            once: true,
          },
        });

        // Entrance
        statsTl.fromTo(
          statsPanelRef.current,
          {
            opacity: 0,
            y: 30,
            scale: 0.98,
            borderColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 0px rgba(255,122,0,0)",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
          }
        );

        // Subtle single non-looping orange highlight flash that settles
        statsTl.to(
          statsPanelRef.current,
          {
            borderColor: "rgba(255, 122, 0, 0.5)",
            boxShadow: "0 0 45px -10px rgba(255, 122, 0, 0.35)",
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.3"
        );

        statsTl.to(
          statsPanelRef.current,
          {
            borderColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 20px -10px rgba(255, 122, 0, 0.08)",
            duration: 0.9,
            ease: "power2.inOut",
          }
        );

        // Stagger inner stat items
        statsTl.fromTo(
          ".stat-card-item",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
          0.3
        );
      }

      // 4. SOFT LOW-OPACITY BACKGROUND GLOW
      if (glowRef.current && sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          animation: gsap.fromTo(
            glowRef.current,
            { opacity: 0, scale: 0.85 },
            { opacity: 0.3, scale: 1, ease: "none" }
          ),
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* Background Soft Low-Opacity Glow underneath metrics */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-12 h-[450px] w-[750px] -translate-x-1/2 rounded-full blur-[140px] opacity-0 mix-blend-screen"
        style={{
          background: "radial-gradient(circle, rgba(255,122,0,0.22) 0%, transparent 70%)",
          willChange: "opacity, transform",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p ref={labelRef} className="text-sm font-medium text-primary">
            Beneficios
          </p>
          <h2
            ref={titleMaskRef}
            className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl will-change-transform"
          >
            La tecnología solo tiene valor cuando produce{" "}
            <span className="relative inline-block highlight-orange font-bold">
              resultados
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
        </div>

        {/* Benefits Grid */}
        <div
          ref={benefitsGridRef}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((b) => (
            <div
              key={b.title}
              className="benefit-item flex gap-4 opacity-0 will-change-transform"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary transition-colors duration-300 hover:border-primary/40 shadow-sm">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">{b.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Metrics Panel */}
        <div
          ref={statsPanelRef}
          className="mt-20 grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-10 lg:grid-cols-4 opacity-0 will-change-transform transition-all duration-300"
        >
          {stats.map((s, idx) => (
            <AnimatedStat
              key={s.label}
              to={s.to}
              suffix={s.suffix}
              label={s.label}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
