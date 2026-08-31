import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Quote, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";

import testimonialM3M6 from "@/assets/Testimonios/m3m6.png";
import testimonialElizabeth from "@/assets/Testimonios/elizabeth.png";
import testimonialMeraki from "@/assets/Testimonios/Meraki.jpeg";
import testimonialSkyBrothers from "@/assets/Testimonios/Sky brothers.jpeg";

interface Testimonial {
  name: string;
  title: string;
  company: string;
  description: string;
  imageUrl: string;
  metric?: string;
  websiteUrl?: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Adan García",
    title: "Fundador",
    company: "M3M6 Ambiental",
    description:
      "SiteLabs transformó nuestra plataforma corporativa con una arquitectura rápida y profesional. Logramos proyectar el impacto de nuestros servicios ambientales y elevar la conversión de clientes.",
    imageUrl: testimonialM3M6,
    metric: "+42% conversión",
    websiteUrl: "https://m3m6.net",
  },
  {
    name: "Marijose Espina",
    title: "Fundadora",
    company: "Sky Brothers · Lavado de Muebles",
    description:
      "SiteLabs transformó la forma en que conseguimos clientes para nuestro servicio de lavado de salas, colchones y tapicería. Diseñaron una página moderna donde la gente ve nuestros resultados antes y después, cotiza al instante y agenda su servicio a domicilio por WhatsApp sin fricciones.",
    imageUrl: testimonialSkyBrothers,
    metric: "+65% cotizaciones",
    websiteUrl: "https://skyrothers.com.mx",
  },
  {
    name: "Elizabeth Hernández",
    title: "Gerente General",
    company: "Taquería El Pipirín",
    description:
      "El menú y la experiencia de pedidos en línea que nos diseñaron es súper rápida e intuitiva. Capturaron el sazón de nuestra marca y nuestros pedidos digitales se dispararon.",
    imageUrl: testimonialElizabeth,
    metric: "+28% pedidos",
    websiteUrl: "https://taqueriaelpipirin.com",
  },
  {
    name: "Jaqueline Fuentes (Meraki)",
    title: "Tatuadora y creadora",
    company: "Meraki Studio",
    description:
      "SiteLabs logró plasmar la estética y el arte de mi estudio en una experiencia digital impecable. Mis clientes ahora exploran mi portafolio y agendan sus citas de forma fluida.",
    imageUrl: testimonialMeraki,
    metric: "+50% reservas",
    websiteUrl: "https://meraki-studio-green.vercel.app",
  },
];

const variants = {
  enter: (direction: "next" | "prev") => ({
    opacity: 0,
    x: direction === "next" ? 35 : -35,
    scale: 0.98,
    filter: "blur(4px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: (direction: "next" | "prev") => ({
    opacity: 0,
    x: direction === "next" ? -35 : 35,
    scale: 0.98,
    filter: "blur(4px)",
  }),
};

export function Testimonials({ className }: { className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev">("next");

  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const avatarWrapperRef = useRef<HTMLDivElement>(null);
  const quoteCardRef = useRef<HTMLDivElement>(null);
  const quoteIconRef = useRef<SVGSVGElement>(null);

  const handleNext = () => {
    setSlideDirection("next");
    setCurrentIndex((index) => (index + 1) % testimonials.length);
  };

  const handlePrevious = () => {
    setSlideDirection("prev");
    setCurrentIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(
          [labelRef.current, titleRef.current, avatarWrapperRef.current, quoteCardRef.current],
          { opacity: 1, y: 0, scale: 1, filter: "none" },
        );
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
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        );
      }

      if (titleRef.current) {
        introTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 28, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.95, ease: "power3.out" },
          "-=0.4",
        );
      }

      // 2. TESTIMONIAL CARD & AVATAR ENTRANCE
      if (desktopContainerRef.current) {
        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: desktopContainerRef.current,
            start: "top 85%",
            once: true,
          },
        });

        if (avatarWrapperRef.current) {
          cardTl.fromTo(
            avatarWrapperRef.current,
            { opacity: 0, scale: 1.04, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "power3.out" },
          );
        }

        if (quoteCardRef.current) {
          cardTl.fromTo(
            quoteCardRef.current,
            {
              opacity: 0,
              y: 35,
              scale: 0.975,
              filter: "blur(5px)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.1,
              ease: "power3.out",
            },
            "-=0.8",
          );
        }

        if (quoteIconRef.current) {
          cardTl.fromTo(
            quoteIconRef.current,
            { opacity: 0, scale: 0.8, rotate: -8 },
            { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: "power2.out" },
            "-=0.9",
          );
        }
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 mb-16">
        <div className="max-w-2xl">
          <p ref={labelRef} className="text-sm font-medium text-primary">
            Testimonios
          </p>
          <h2
            ref={titleRef}
            className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl will-change-transform"
          >
            <span className="relative inline-block highlight-orange font-bold">
              Confianza
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            construida con resultados
          </h2>
        </div>
      </div>

      <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
        {/* Desktop layout */}
        <div
          ref={desktopContainerRef}
          className="hidden md:flex relative items-center min-h-[480px]"
        >
          {/* Avatar Image */}
          <div
            ref={avatarWrapperRef}
            className="w-[420px] h-[420px] lg:w-[470px] lg:h-[470px] rounded-3xl overflow-hidden bg-card border border-border/60 shadow-2xl flex-shrink-0 relative group opacity-0 will-change-transform"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentTestimonial.imageUrl}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full absolute inset-0"
              >
                <img
                  src={currentTestimonial.imageUrl}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none z-10" />
          </div>

          {/* Testimonial Quote Card */}
          <div
            ref={quoteCardRef}
            className="bg-card/95 backdrop-blur-xl border border-border/80 rounded-3xl shadow-2xl p-8 lg:p-10 ml-[-80px] z-10 max-w-xl flex-1 relative opacity-0 will-change-transform transition-colors duration-500 overflow-hidden min-h-[300px] flex flex-col justify-center"
          >
            <Quote
              ref={quoteIconRef}
              className="absolute top-6 right-6 h-12 w-12 text-primary/15 transition-transform duration-500 pointer-events-none"
            />

            <AnimatePresence mode="wait" custom={slideDirection} initial={false}>
              <motion.div
                key={currentTestimonial.name}
                custom={slideDirection}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-6">
                  {currentTestimonial.metric && (
                    <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary border border-primary/20 shadow-sm">
                      {currentTestimonial.metric}
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {currentTestimonial.name}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground">
                    {currentTestimonial.title} · {currentTestimonial.company}
                  </p>
                </div>

                <p className="text-foreground/90 text-base leading-relaxed mb-8 italic">
                  “{currentTestimonial.description}”
                </p>

                {currentTestimonial.websiteUrl && (
                  <div>
                    <a
                      href={currentTestimonial.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 shadow-sm group/btn cursor-pointer"
                    >
                      <span>Visitar sitio hecho por SiteLabs</span>
                      <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden max-w-sm mx-auto text-center bg-transparent">
          {/* Avatar */}
          <div className="w-full aspect-square bg-card border border-border/60 rounded-3xl overflow-hidden mb-6 shadow-xl relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentTestimonial.imageUrl}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full absolute inset-0"
              >
                <img
                  src={currentTestimonial.imageUrl}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none z-10" />
          </div>

          {/* Card content */}
          <div className="px-4 bg-card/90 backdrop-blur-md border border-border/80 rounded-3xl p-6 shadow-lg overflow-hidden min-h-[260px] flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={slideDirection} initial={false}>
              <motion.div
                key={currentTestimonial.name}
                custom={slideDirection}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentTestimonial.metric && (
                  <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary border border-primary/20">
                    {currentTestimonial.metric}
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {currentTestimonial.name}
                </h3>

                <p className="text-xs font-medium text-muted-foreground mb-4">
                  {currentTestimonial.title} · {currentTestimonial.company}
                </p>

                <p className="text-foreground/90 text-sm leading-relaxed mb-6 italic">
                  “{currentTestimonial.description}”
                </p>

                {currentTestimonial.websiteUrl && (
                  <div className="flex justify-center">
                    <a
                      href={currentTestimonial.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 shadow-sm group/btn cursor-pointer"
                    >
                      <span>Visitar sitio hecho por SiteLabs</span>
                      <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="flex justify-center items-center gap-6 mt-10">
          {/* Previous */}
          <button
            onClick={handlePrevious}
            aria-label="Testimonio anterior"
            className="w-12 h-12 rounded-full bg-card border border-border/80 shadow-md flex items-center justify-center hover:bg-muted hover:border-primary/40 transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, testimonialIndex) => (
              <button
                key={testimonialIndex}
                onClick={() => {
                  setSlideDirection(testimonialIndex > currentIndex ? "next" : "prev");
                  setCurrentIndex(testimonialIndex);
                }}
                className={cn(
                  "h-3 rounded-full transition-all duration-300 cursor-pointer",
                  testimonialIndex === currentIndex
                    ? "bg-primary w-8 shadow-sm shadow-primary/30"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/60 w-3",
                )}
                aria-label={`Ir al testimonio ${testimonialIndex + 1}`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={handleNext}
            aria-label="Siguiente testimonio"
            className="w-12 h-12 rounded-full bg-card border border-border/80 shadow-md flex items-center justify-center hover:bg-muted hover:border-primary/40 transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
}
