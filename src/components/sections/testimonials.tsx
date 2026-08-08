import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Quote,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion-primitives";

import testimonialM3M6 from "@/assets/Testimonios/m3m6.png";
import testimonialElizabeth from "@/assets/Testimonios/elizabeth.png";
import testimonialMeraki from "@/assets/Testimonios/Meraki.jpeg";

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
    name: "Elizabeth",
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

export function Testimonials({ className }: { className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () =>
    setCurrentIndex((index) => (index + 1) % testimonials.length);
  const handlePrevious = () =>
    setCurrentIndex(
      (index) => (index - 1 + testimonials.length) % testimonials.length
    );

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 mb-16">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Testimonios</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            <span className="relative inline-block highlight-orange font-bold">
              Confianza
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            construida con resultados
          </h2>
        </Reveal>
      </div>

      <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
        {/* Desktop layout */}
        <div className="hidden md:flex relative items-center">
          {/* Avatar */}
          <div className="w-[420px] h-[420px] lg:w-[470px] lg:h-[470px] rounded-3xl overflow-hidden bg-card border border-border/60 shadow-2xl flex-shrink-0 relative group">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.imageUrl}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full h-full"
              >
                <img
                  src={currentTestimonial.imageUrl}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Card */}
          <div className="bg-card/95 backdrop-blur-xl border border-border/80 rounded-3xl shadow-2xl p-8 lg:p-10 ml-[-80px] z-10 max-w-xl flex-1 relative">
            <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <div className="mb-6">
                  {currentTestimonial.metric && (
                    <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary border border-primary/20">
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
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.imageUrl}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full h-full"
              >
                <img
                  src={currentTestimonial.imageUrl}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Card content */}
          <div className="px-4 bg-card/90 backdrop-blur-md border border-border/80 rounded-3xl p-6 shadow-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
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
                onClick={() => setCurrentIndex(testimonialIndex)}
                className={cn(
                  "h-3 rounded-full transition-all duration-300 cursor-pointer",
                  testimonialIndex === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/60 w-3"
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
