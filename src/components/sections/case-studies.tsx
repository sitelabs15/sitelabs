import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import {
  ArrowUpRight,
  Sparkles,
  ChevronDown,
  ArrowRight,
  Globe,
  LayoutTemplate,
  Palette,
  Video,
  Clapperboard,
  Mail,
  Megaphone,
  PenLine,
  Rocket,
  HandCoins,
  Send,
  Box,
  ShoppingCart,
  CreditCard,
  BookOpen,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import fintech from "@/assets/case-fintech.jpg";
import ecommerce from "@/assets/case-ecommerce.jpg";
import ai from "@/assets/case-ai.jpg";
import caseIdentity from "@/assets/casos de exito/tarjeta1.png";
import caseCard2 from "@/assets/casos de exito/tarjeta2.png";
import caseCard3 from "@/assets/casos de exito/tarjeta3.png";

const cases = [
  {
    img: caseIdentity,
    category: "Diseño & Desarrollo · Marca",
    title: "Páginas Web con Identidad",
    problem: "Sitios estáticos y genéricos que no transmiten la esencia de la marca ni generan confianza.",
    solution: "Desarrollo a medida con identidad visual de impacto, código optimizado y estructura orientada a conversión.",
    results: ["100% Identidad Única", "Carga en < 1s", "+45% conversión"],
  },
  {
    img: caseCard2,
    category: "E-Commerce · Marca",
    title: "Rediseño visual y checkout optimizado para marca direct-to-consumer",
    problem: "Una tienda con alto tráfico pero conversión estancada.",
    solution: "Nueva experiencia de compra premium, checkout optimizado y campañas de retención.",
    results: ["+68% ventas móviles", "+28% ticket promedio", "99 Lighthouse score"],
  },
  {
    img: caseCard3,
    category: "Ecosistema Digital 360° · Todo Incluido",
    title: "Todo lo necesario para tu presencia digital",
    problem: "Gestionar múltiples proveedores para imágenes, videos, pasarelas de pago y desarrollo entorpece el lanzamiento.",
    solution: "Solución integral: diseño visual, mockups, producción multimedia, procesadores de pago e infraestructura lista para vender.",
    results: ["Ecosistema 360°", "Pagos Integrados", "Assets Multimedia Premium"],
  },
];

const servicesList = [
  { name: "Sitio Web", icon: Globe, category: "Sitios Web" },
  { name: "Landing Pages", icon: LayoutTemplate, category: "Landing Pages" },
  { name: "Branding / Rebranding", icon: Palette, category: "Branding" },
  { name: "Video", icon: Video, category: "Branding" },
  { name: "Animación", icon: Clapperboard, category: "Branding" },
  { name: "Email Marketing", icon: Mail, category: "Landing Pages" },
  { name: "Publicidad Digital", icon: Megaphone, category: "Landing Pages" },
  { name: "Redacción Publicitaria", icon: PenLine, category: "Landing Pages" },
  { name: "Campañas", icon: Rocket, category: "Landing Pages" },
  { name: "Formularios de Donación", icon: HandCoins, category: "Sitios Web" },
  { name: "Correo Directo", icon: Send, category: "Branding" },
  { name: "Renders de Productos", icon: Box, category: "Branding" },
  { name: "Tiendas en Línea", icon: ShoppingCart, category: "E-Commerce" },
  { name: "Pasarelas de Pago", icon: CreditCard, category: "E-Commerce" },
  { name: "Blogs Web", icon: BookOpen, category: "Sitios Web" },
  { name: "Gestión de Tiendas", icon: Store, category: "E-Commerce" },
];

export function CaseStudies() {
  const [showMoreResults, setShowMoreResults] = useState(false);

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

        {/* Botón para ver más resultados */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowMoreResults(!showMoreResults)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>{showMoreResults ? "Ocultar resultados" : "Ver más resultados"}</span>
            <ChevronDown
              className={cn(
                "h-5 w-5 transition-transform duration-300",
                showMoreResults && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Lista desplegable de Proyectos hechos por Sitelabs */}
        <AnimatePresence>
          {showMoreResults && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden mt-12 pt-8 border-t border-border/60"
            >
              <div className="text-center max-w-xl mx-auto mb-10">
                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                  Proyectos hechos por Sitelabs
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Explora nuestros proyectos y soluciones especializadas por cada categoría de servicio.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {servicesList.map((service) => (
                  <a
                    key={service.name}
                    href={`/proyectos?categoria=${encodeURIComponent(service.category)}`}
                    className="group relative flex items-center justify-between p-5 rounded-2xl border border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <service.icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        Ver proyectos de {service.name}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                  </a>
                ))}
              </div>

              {/* Botón a la subpágina de proyectos */}
              <div className="mt-10 flex justify-center">
                <a
                  href="/proyectos"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-primary/40 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground font-semibold shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <span>Ver página de proyectos</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
