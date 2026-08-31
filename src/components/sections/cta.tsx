import { useRef, useEffect } from "react";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";
import { Sparkles, Mail, ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion, isDesktopPointer } from "@/lib/motion-system";

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const labmarkRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLDivElement>(null);

  // Magnetic hover on desktop for primary CTA button
  const handlePrimaryMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktopPointer() || prefersReducedMotion()) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
    btn.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`;
  };

  const handlePrimaryMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "translate3d(0, 0, 0) scale(1)";
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set([labmarkRef.current, titleRef.current, descRef.current, btnsRef.current], {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "none",
        });
        if (glowRef.current) {
          glowRef.current.style.opacity = "0.35";
        }
        return;
      }

      // 1. GRADUAL RADIAL ORANGE GLOW ON APPROACH
      if (glowRef.current && sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 90%",
          end: "top 30%",
          scrub: true,
          animation: gsap.fromTo(
            glowRef.current,
            { opacity: 0, scale: 0.8 },
            { opacity: 0.5, scale: 1.05, ease: "none" },
          ),
        });
      }

      // 2. TIMELINE ENTRANCE
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (labmarkRef.current) {
        tl.fromTo(
          labmarkRef.current,
          { opacity: 0, scale: 0.82, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" },
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 35, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power4.out" },
          "-=0.4",
        );
      }

      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.5",
        );
      }

      if (btnsRef.current) {
        tl.fromTo(
          btnsRef.current,
          { opacity: 0, y: 18, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" },
          "-=0.4",
        );
      }

      // Slow particle drift in background
      gsap.to(".cta-ambient-dot-1", {
        y: "-=25",
        x: "+=10",
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".cta-ambient-dot-2", {
        y: "+=20",
        x: "-=12",
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="contacto" className="relative overflow-hidden py-32">
      {/* Background Soft Orange Radial Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] opacity-0 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(255,122,0,0.26) 0%, rgba(255,122,0,0.06) 55%, transparent 70%)",
          willChange: "opacity, transform",
        }}
      />

      {/* Decorative Ambient Dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="cta-ambient-dot-1 absolute left-[20%] top-[35%] h-2 w-2 rounded-full bg-primary/40 blur-[0.5px]" />
        <span className="cta-ambient-dot-2 absolute right-[22%] top-[60%] h-1.5 w-1.5 rounded-full bg-primary/35 blur-[0.5px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        {/* Isotipo */}
        <div ref={labmarkRef} className="flex justify-center opacity-0 will-change-transform">
          <LabMark className="h-16 w-16" hoverPlay />
        </div>

        {/* Headline */}
        <h2
          ref={titleRef}
          className="mt-8 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-6xl opacity-0 will-change-transform"
        >
          ¿Listo para tener tu propio{" "}
          <span className="relative inline-block highlight-orange font-bold">
            Departamento Digital
            <Sparkles className="absolute -top-3 -right-5 h-5 w-5 text-primary animate-pulse" />
          </span>
          ?
        </h2>

        {/* Supporting description */}
        <p
          ref={descRef}
          className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground opacity-0 will-change-transform leading-relaxed"
        >
          Construye una base sólida con nuestros proyectos Setup y acelera tu crecimiento con un
          equipo multidisciplinario experto y 100% flexible.
        </p>

        {/* Action Buttons */}
        <div
          ref={btnsRef}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0 will-change-transform"
        >
          <div
            ref={primaryBtnRef}
            onMouseMove={handlePrimaryMouseMove}
            onMouseLeave={handlePrimaryMouseLeave}
            className="transition-transform duration-200 ease-out will-change-transform"
          >
            <Btn
              as="a"
              href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20comercial%20gratuito%20para%20mi%20empresa"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="group shadow-xl hover:shadow-[0_0_35px_rgba(255,122,0,0.6)] transition-all duration-300"
            >
              <span>Agendar Diagnóstico Comercial</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Btn>
          </div>

          <Btn
            as="a"
            href="mailto:contacto@sitelabs.com.mx?subject=Solicitud%20de%20Diagn%C3%B3stico%20Comercial"
            variant="secondary"
            size="lg"
            className="inline-flex items-center gap-2 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
          >
            <Mail className="h-4 w-4" />
            <span>Evaluar por Correo</span>
          </Btn>
        </div>
      </div>
    </section>
  );
}
