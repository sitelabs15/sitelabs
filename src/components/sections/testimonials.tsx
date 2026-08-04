import { Star, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";

const testimonials = [
  {
    quote:
      "SiteLabs no entregó una web, entregó un producto. La diferencia en conversión fue inmediata y medible.",
    name: "Elena Márquez",
    role: "CEO",
    company: "Nordvault",
    metric: "+42% conversión",
    initials: "EM",
  },
  {
    quote:
      "Su enfoque en diseño y velocidad es único. Lograron transmitir la esencia de nuestra marca con precisión.",
    name: "Mateo Rivas",
    role: "Head of Growth",
    company: "Lumen Store",
    metric: "+28% ticket medio",
    initials: "MR",
  },
  {
    quote:
      "Automatizar los procesos de reporte con IA nos ahorró horas de trabajo semanal. Excelente ejecución.",
    name: "Sofía Peralta",
    role: "COO",
    company: "Quantia AI",
    metric: "-70% tareas manuales",
    initials: "SP",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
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

        <Stagger className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/30">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-primary" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
