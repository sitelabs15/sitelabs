import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { ArrowUpRight, Sparkles } from "lucide-react";
import fintech from "@/assets/case-fintech.jpg";
import ecommerce from "@/assets/case-ecommerce.jpg";
import ai from "@/assets/case-ai.jpg";

const cases = [
  {
    img: fintech,
    category: "Fintech · Producto",
    title: "Plataforma de pagos transfronterizos con foco en conversión",
    problem: "Un panel financiero lento y confuso que frenaba la adopción.",
    solution: "Rediseño completo del producto con arquitectura escalable y datos en tiempo real.",
    results: ["+42% conversion", "-35% tiempo de registro", "< 1s tiempo de carga"],
  },
  {
    img: ecommerce,
    category: "E-Commerce · Marca",
    title: "Rediseño visual y checkout optimizado para marca direct-to-consumer",
    problem: "Una tienda con alto tráfico pero conversión estancada.",
    solution: "Nueva experiencia de compra premium, checkout optimizado y campañas de retención.",
    results: ["+68% ventas móviles", "+28% ticket promedio", "99 Lighthouse score"],
  },
  {
    img: ai,
    category: "B2B SaaS · IA & Automatización",
    title: "Plataforma de inteligencia de mercado impulsada por IA",
    problem: "Automatizar análisis complejos sin perder claridad para el usuario.",
    solution: "Plataforma con IA integrada, visualizaciones inteligentes y flujos automatizados.",
    results: ["-70% trabajo manual", "+5x insights", "99 Lighthouse"],
  },
];

export function CaseStudies() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Casos de éxito</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            <span className="relative inline-block highlight-orange font-bold">
              Resultados
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>{" "}
            que hablan por sí solos
          </h2>
        </Reveal>

        <Stagger className="mt-14 space-y-6" stagger={0.12}>
          {cases.map((c) => (
            <StaggerItem key={c.title}>
              <article className="group grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 lg:grid-cols-2 lg:p-8">
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={c.img}
                    alt={`Caso de éxito ${c.title}`}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs uppercase tracking-widest text-primary">{c.category}</span>
                  <h3 className="mt-2 flex items-center gap-2 text-2xl font-semibold text-foreground">
                    {c.title}
                    <ArrowUpRight className="h-5 w-5 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <div className="mt-5 space-y-3 text-sm">
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Problema. </span>
                      {c.problem}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Solución. </span>
                      {c.solution}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.results.map((r) => (
                      <span
                        key={r}
                        className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
