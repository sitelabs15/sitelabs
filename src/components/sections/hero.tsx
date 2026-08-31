import { useRef, useEffect } from "react";
import { Code2, BarChart3, Sparkles, Palette, Globe, Zap, FileText } from "lucide-react";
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

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.38c0-4.54 3.7-8.24 8.25-8.24zm4.52 11.59c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.18-.54.06s-1.05-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.32z" />
    </svg>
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
          { opacity: 1, y: 0, scale: 1 },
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
          0.1,
        );
      }

      // 2. Headline
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power4.out" },
          0.2,
        );
      }

      // 4. Description
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          0.5,
        );
      }

      // 5. CTA Buttons
      if (btnsRef.current) {
        tl.fromTo(
          btnsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          0.65,
        );
      }

      // 6. LabMark Center
      if (labmarkRef.current) {
        tl.fromTo(
          labmarkRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          0.35,
        );
      }

      // 7. Tech cards
      tl.fromTo(
        ".hero-card",
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        0.45,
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
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            <span className="font-semibold text-primary">Tu Departamento Digital Externo</span>
            <span className="text-border">·</span>
            <span>Laboratorio de Sitios en Internet</span>
          </div>

          <h1
            ref={headlineRef}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-gradient sm:text-6xl lg:text-7xl"
          >
            Construimos tu espacio en internet y{" "}
            <span
              ref={highlightRef}
              className="relative inline-block highlight-orange font-bold uppercase"
            >
              ESCALAMOS TUS VENTAS
              <Sparkles className="absolute -top-3 -right-5 h-5 w-5 text-primary animate-pulse" />
            </span>
            .
          </h1>

          <p ref={descRef} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Operamos como tu{" "}
            <strong className="text-foreground font-semibold">Departamento Digital Externo</strong>{" "}
            bajo un modelo híbrido: <span className="text-foreground">Proyectos Setup</span> para
            construir tu base sólida + <span className="text-foreground">Paquetes Mensuales</span>{" "}
            de marketing, SEO e IA. Paga solo por lo que necesitas y el tiempo que lo necesitas, con
            un equipo multidisciplinario a tu medida.
          </p>

          <div ref={btnsRef} className="mt-9 flex flex-wrap items-center gap-4">
            <Btn
              as="a"
              href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20reservar%20una%20consultor%C3%ADa%20para%20mi%20empresa"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="primary"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
              <span>Reservar consultoría</span>
            </Btn>
            <Btn
              as="a"
              href="/cuestionario"
              size="lg"
              variant="secondary"
              className="border-[#8A3FFC]/40 bg-[#8A3FFC]/15 text-[#8A3FFC] hover:bg-[#8A3FFC] hover:text-white hover:border-[#8A3FFC] shadow-lg hover:shadow-[0_0_30px_-5px_rgba(138,63,252,0.45)] transition-all duration-300"
            >
              <FileText className="h-4 w-4" />
              <span>Llenar formulario gratuito</span>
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

          <FloatCard className="left-0 top-6 w-60" delay={0}>
            <div className="mb-2 flex items-center gap-2 text-primary">
              <Code2 className="h-4 w-4" />
              <span className="text-xs font-medium text-foreground">Setup + Iguala Mensual</span>
            </div>
            <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground">
              {`const siteLabs = setup({
  equipo: "multidisciplinario",
  modelo: "100% flexible",
});`}
            </pre>
          </FloatCard>

          <FloatCard className="right-0 top-0 w-52" delay={0.6}>
            <div className="mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">Ahorro vs. Nómina</span>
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

          <FloatCard className="bottom-16 right-4 w-60" delay={1} amp={16}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: "#8A3FFC" }} />
              <span className="text-xs font-medium text-foreground">Depto. Digital Activo</span>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              SEO, Campañas Ads & Automatización en curso…
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full rounded-full animate-pulse"
                style={{
                  background: "linear-gradient(90deg, #8A3FFC, #ff7a00)",
                  width: "90%",
                }}
              />
            </div>
          </FloatCard>

          <FloatCard className="bottom-4 left-2 flex w-auto items-center gap-3" delay={0.3}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">3 Pilares de Solución</p>
              <p className="text-[10px] text-muted-foreground">Presencia · Atracción · Ventas</p>
            </div>
          </FloatCard>

          <FloatCard className="left-8 top-1/2 flex w-auto items-center gap-2" delay={1.3}>
            <Palette className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Branding & Menús QR</span>
          </FloatCard>

          <FloatCard className="right-16 top-1/2 flex w-auto items-center gap-2" delay={0.9}>
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Tarjetas NFC & Maps</span>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}
