import { useRef, useEffect } from "react";
import { Code2, BarChart3, Sparkles, Palette, Globe, Zap } from "lucide-react";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";
import { gsap, prefersReducedMotion } from "@/lib/motion-system";

function FloatCard({
  children,
  className,
  delay = 0,
  amp = 12,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amp?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;

    const el = cardRef.current;
    if (!el) return;

    const anim = gsap.to(el, {
      y: -amp,
      duration: 3 + delay * 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: delay * 0.5,
    });

    return () => {
      anim.kill();
    };
  }, [delay, amp]);

  return (
    <div
      ref={cardRef}
      className={`hero-card glass absolute rounded-2xl p-4 shadow-xl border border-border/80 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const labmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(
          [
            eyebrowRef.current,
            headlineRef.current,
            highlightRef.current,
            descRef.current,
            btnsRef.current,
            labmarkRef.current,
            ".hero-card",
          ],
          { opacity: 1, y: 0, scale: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Eyebrow
      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          0.1
        );
      }

      // 2. Headline
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power4.out" },
          0.2
        );
      }

      // 4. Description
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          0.5
        );
      }

      // 5. CTA Buttons
      if (btnsRef.current) {
        tl.fromTo(
          btnsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          0.65
        );
      }

      // 6. LabMark Center
      if (labmarkRef.current) {
        tl.fromTo(
          labmarkRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          0.35
        );
      }

      // 7. Tech cards
      tl.fromTo(
        ".hero-card",
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        0.45
      );
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        {/* Left Column */}
        <div>
          <div
            ref={eyebrowRef}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Laboratorio de productos digitales
          </div>

          <h1
            ref={headlineRef}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-gradient sm:text-6xl lg:text-7xl"
          >
            Diseñamos experiencias digitales que hacen{" "}
            <span
              ref={highlightRef}
              className="relative inline-block highlight-orange font-bold uppercase"
            >
              CRECER
              <Sparkles className="absolute -top-3 -right-5 h-5 w-5 text-primary animate-pulse" />
            </span>{" "}
            negocios.
          </h1>

          <p
            ref={descRef}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Desarrollamos sitios web premium, branding, inteligencia artificial y estrategias
            digitales para empresas que buscan destacar.
          </p>

          <div
            ref={btnsRef}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Btn
              as="a"
              href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Agenda una consulta
            </Btn>
            <Btn as="a" href="#servicios" size="lg" variant="secondary">
              Ver servicios
            </Btn>
          </div>
        </div>

        {/* Right Column: Tech composition */}
        <div className="relative hidden h-[500px] lg:block" aria-hidden>
          <div
            ref={labmarkRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <LabMark className="h-40 w-40 opacity-90" hoverPlay />
          </div>

          <FloatCard className="left-0 top-6 w-56" delay={0}>
            <div className="mb-2 flex items-center gap-2 text-primary">
              <Code2 className="h-4 w-4" />
              <span className="text-xs font-medium text-foreground">Código</span>
            </div>
            <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground">
{`export const site =
  build({ speed: 100 });`}
            </pre>
          </FloatCard>

          <FloatCard className="right-0 top-0 w-52" delay={0.6}>
            <div className="mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">Analytics</span>
            </div>
            <div className="flex h-12 items-end gap-1.5">
              {[40, 65, 45, 80, 55, 95].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className="w-3 rounded-sm bg-primary/70 transition-all duration-300"
                />
              ))}
            </div>
          </FloatCard>

          <FloatCard className="bottom-16 right-4 w-56" delay={1} amp={16}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: "#8A3FFC" }} />
              <span className="text-xs font-medium text-foreground">AI Assistant</span>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              Optimizando conversión en tiempo real…
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full rounded-full animate-pulse"
                style={{
                  background: "linear-gradient(90deg, #8A3FFC, #ff7a00)",
                  width: "75%",
                }}
              />
            </div>
          </FloatCard>

          <FloatCard className="bottom-4 left-2 flex w-auto items-center gap-3" delay={0.3}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">Website</p>
              <p className="text-[10px] text-muted-foreground">99 / 100 Lighthouse</p>
            </div>
          </FloatCard>

          <FloatCard className="left-8 top-1/2 flex w-auto items-center gap-2" delay={1.3}>
            <Palette className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Branding</span>
          </FloatCard>

          <FloatCard className="right-16 top-1/2 flex w-auto items-center gap-2" delay={0.9}>
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Motion</span>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}
