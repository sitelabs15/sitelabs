import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { CTA } from "@/components/sections/cta";
import {
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  ArrowLeft,
  Filter,
  Layers,
  Globe,
  ShoppingCart,
  Palette,
  Bot,
  LayoutTemplate,
} from "lucide-react";

import fintech from "@/assets/case-fintech.jpg";
import ecommerce from "@/assets/case-ecommerce.jpg";
import ai from "@/assets/case-ai.jpg";
import m3m6Img from "@/assets/Testimonios/m3m6.png";
import automatikaImg from "@/assets/automatikalogo.png";

const proyectosSearchSchema = z.object({
  categoria: z.string().optional(),
});

export const Route = createFileRoute("/proyectos")({
  validateSearch: proyectosSearchSchema,
  component: ProyectosPage,
});

interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  categoryTag: "Sitios Web" | "E-Commerce" | "Branding" | "IA & SaaS" | "Landing Pages";
  description: string;
  results: string[];
  image: string;
  tags: string[];
  url?: string;
}

const categories = [
  "Todos",
  "Sitios Web",
  "E-Commerce",
  "Branding",
  "IA & SaaS",
  "Landing Pages",
] as const;

const projectsList: Project[] = [
  {
    id: "m3m6",
    title: "Sitio Web Corporativo y Soluciones Ambientales",
    client: "M3M6 Ambiental",
    category: "Sitios Web · E-Commerce",
    categoryTag: "Sitios Web",
    description:
      "Diseño y desarrollo de plataforma web optimizada para alta conversión, gestión de servicios ambientales y experiencia de usuario fluida.",
    results: ["+42% conversión de leads", "Carga en < 1 segundo", "Diseño Responsive Premium"],
    image: m3m6Img,
    tags: ["React", "TypeScript", "TailwindCSS", "SEO"],
    url: "https://m3m6.net",
  },
  {
    id: "fintech",
    title: "Plataforma de Pagos Transfronterizos",
    client: "Nordvault Financial",
    category: "Fintech · Producto SaaS",
    categoryTag: "IA & SaaS",
    description:
      "Rediseño completo de producto financiero con arquitectura de datos en tiempo real, dashboards intuitivos y checkout sin fricciones.",
    results: ["-35% tiempo de registro", "+55% retención de usuarios", "Integración API"],
    image: fintech,
    tags: ["Product Design", "React", "Node.js", "Financial APIs"],
  },
  {
    id: "ecommerce",
    title: "Rediseño Visual & Checkout Optimizado",
    client: "Lumen Store",
    category: "E-Commerce · Marca DTC",
    categoryTag: "E-Commerce",
    description:
      "Tienda en línea completa de alto rendimiento con catálogo interactivo, experiencia móvil optimizada y secuencias de retención.",
    results: ["+68% ventas móviles", "+28% ticket promedio", "99 Lighthouse Score"],
    image: ecommerce,
    tags: ["Shopify / Custom", "E-Commerce UI", "Analytics"],
  },
  {
    id: "quantia-ai",
    title: "Plataforma de Inteligencia de Mercado",
    client: "Quantia AI",
    category: "B2B SaaS · Inteligencia Artificial",
    categoryTag: "IA & SaaS",
    description:
      "Sistema SaaS impulsado por IA para automatizar reportes financieros, visualización inteligente de datos y resúmenes ejecutivos.",
    results: ["-70% trabajo manual", "+5x generación de insights", "Automatización IA"],
    image: ai,
    tags: ["AI Agents", "Python", "React", "Data Viz"],
  },
  {
    id: "automatika",
    title: "Landing Page & Sistema de Ventas con IA",
    client: "Automatika",
    category: "Landing Pages · IA",
    categoryTag: "Landing Pages",
    description:
      "Landing page de alto impacto con integración de agente de inteligencia artificial para calificación de prospectos 24/7.",
    results: ["+80% respuesta rápida", "Leads calificados en automático", "UI Futurista"],
    image: automatikaImg,
    tags: ["Landing Page", "AI Chatbot", "Framer Motion"],
  },
];

function ProyectosPage() {
  const search = Route.useSearch();
  const categoriaFromUrl = search?.categoria;

  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (categoriaFromUrl && (categories as readonly string[]).includes(categoriaFromUrl)) {
      return categoriaFromUrl;
    }
    return "Todos";
  });

  useEffect(() => {
    if (categoriaFromUrl && (categories as readonly string[]).includes(categoriaFromUrl)) {
      setSelectedCategory(categoriaFromUrl);
    }
  }, [categoriaFromUrl]);

  const filteredProjects =
    selectedCategory === "Todos"
      ? projectsList
      : projectsList.filter((p) => p.categoryTag === selectedCategory);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      <main className="pt-32 pb-24">
        <section className="relative mx-auto max-w-6xl px-6">
          <Reveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Casos de Estudio & Soluciones · SiteLabs</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gradient sm:text-6xl">
              Soluciones que resuelven problemas y{" "}
              <span className="relative inline-block highlight-orange font-extrabold">
                multiplican resultados
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Explora cómo aplicamos nuestro método de diagnóstico estratégico y desarrollo a medida
              para superar cuellos de botella reales en conversión, captación y ventas.
            </p>
          </Reveal>

          {/* Categorías de Filtro */}
          <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-border/60 pb-6">
            <div className="flex items-center gap-2 mr-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5" />
              <span>Filtrar por:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                    : "bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Botón Volver al inicio */}
          <div className="mt-4 flex items-center justify-start">
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60 text-xs font-semibold transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al inicio</span>
            </a>
          </div>

          {/* Grid de Proyectos */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-6 sm:p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5"
                  >
                    <div>
                      {/* Imagen con Aspect Ratio y hover zoom */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-muted mb-6">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="absolute top-3 left-3 rounded-full bg-background/85 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-foreground border border-border/60">
                          {project.category}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                          <span>{project.client}</span>
                          {project.url && (
                            <ArrowUpRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </h2>
                        <h3 className="text-base font-semibold text-foreground/90">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Resultados destacados */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.results.map((res) => (
                          <span
                            key={res}
                            className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer de la tarjeta con tecnologías y botón */}
                    <div className="mt-8 pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground bg-muted/60 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 text-xs font-semibold transition-all duration-300 cursor-pointer"
                        >
                          <span>Visitar sitio</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <a
                          href="/#contacto"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card hover:bg-muted text-foreground border border-border text-xs font-semibold transition-all duration-300 cursor-pointer"
                        >
                          <span>Solicitar proyecto similar</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Botón Volver al inicio al pie de la lista de proyectos */}
          <div className="mt-12 flex justify-center">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-card hover:bg-muted text-foreground border border-border/80 text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-md cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-primary" />
              <span>Volver al inicio</span>
            </a>
          </div>
        </section>

        {/* CTA al pie de la página */}
        <div className="mt-20">
          <CTA />
        </div>
      </main>

      <Footer />
    </div>
  );
}
