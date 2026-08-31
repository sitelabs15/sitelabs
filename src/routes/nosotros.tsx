import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { CTA } from "@/components/sections/cta";
import {
  Sparkles,
  Zap,
  Palette,
  Target,
  Bot,
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Code,
  Users,
  Award,
  Compass,
  Lightbulb,
  Quote,
  Rocket,
  UserPlus,
} from "lucide-react";

import arturoImg from "@/assets/Nosotros/Arturo.jpeg";

export const Route = createFileRoute("/nosotros")({
  component: NosotrosPage,
});

const pillars = [
  {
    icon: Zap,
    title: "Velocidad Extrema",
    description:
      "Optimizamos cada byte, línea de código y asset. Sitios ultrarrápidos que cargan en milisegundos y posicionan mejor en buscadores.",
  },
  {
    icon: Palette,
    title: "Estética Premium",
    description:
      "Diseños modernos, vibrantes y memorables que elevan la percepción de marca y generan confianza inmediata desde el primer segundo.",
  },
  {
    icon: Target,
    title: "Enfoque en Conversión",
    description:
      "No hacemos solo webs bonitas; construimos herramientas de venta optimizadas para transformar visitantes en clientes recurrentes.",
  },
  {
    icon: Bot,
    title: "Innovación con IA",
    description:
      "Integramos agentes de inteligencia artificial y flujos automatizados para calificar leads y automatizar tareas 24/7.",
  },
];

const stats = [
  { value: "+50", label: "Proyectos Entregados" },
  { value: "99.8%", label: "Lighthouse Score Promedio" },
  { value: "+40%", label: "Incremento en Conversión" },
  { value: "24/7", label: "Soporte e Inteligencia Digital" },
];

function NosotrosPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="relative mx-auto max-w-6xl px-6">
          <Reveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Tu Departamento Digital Externo · SiteLabs</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-gradient sm:text-6xl">
              El Laboratorio de sitios en internet que actúa como tu{" "}
              <span className="relative inline-block highlight-orange font-extrabold">
                Departamento Digital
              </span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              El nombre <strong className="text-foreground">SiteLabs</strong> no proviene de "sitios
              web" convencionales, sino de ser un{" "}
              <strong className="text-foreground">Laboratorio de sitios en internet</strong>: el
              espacio propio y único de cada empresa en el mundo digital. Operamos bajo un{" "}
              <span className="text-foreground">modelo híbrido</span> (Proyectos Setup de
              infraestructura + Paquetes Mensuales de crecimiento continuo), brindando el poder de
              un equipo multidisciplinario experto con máxima flexibilidad y rentabilidad.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card hover:bg-muted text-foreground border border-border/80 text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-sm cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-primary" />
                <span>Volver al inicio</span>
              </a>
              <a
                href="/proyectos"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-sm cursor-pointer"
              >
                <span>Ver casos de éxito</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          {/* Estadísticas de impacto */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((st) => (
              <div
                key={st.label}
                className="rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md p-6 text-center shadow-lg"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-primary">{st.value}</span>
                <p className="mt-2 text-xs sm:text-sm font-medium text-muted-foreground">
                  {st.label}
                </p>
              </div>
            ))}
          </div>

          {/* Misión, Visión y Filosofía */}
          <div className="mt-28">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-medium text-primary uppercase tracking-widest">
                Nuestra Esencia
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Misión, Visión y ADN de Marca
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Misión */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl shadow-md">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-6">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Misión</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Ser el departamento digital externo de alto rendimiento para las empresas,
                    construyendo su infraestructura digital y escalando sus ventas continuas con un
                    modelo ágil y accesible.
                  </p>
                </div>
              </div>

              {/* Visión */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl shadow-md">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-6">
                    <Compass className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Visión</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Consolidarnos como el laboratorio de espacios en internet y desarrollo
                    estratégico líder en México y Latinoamérica, redefiniendo la forma en que las
                    empresas operan su crecimiento digital.
                  </p>
                </div>
              </div>

              {/* Filosofía */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl shadow-md">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-6">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">ADN & Filosofía</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Diagnóstico Comercial + Modelo Híbrido (Setup + Acompañamiento Flexible) +
                    Máxima Rentabilidad. No vendemos herramientas innecesarias; construimos
                    soluciones que multiplican los resultados de cada cliente.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sección de Arturo Urbina - CEO y Fundador */}
          <div className="mt-28">
            <Reveal className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-primary uppercase tracking-widest">
                Liderazgo & Fundador
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                La mente detrás de SiteLabs
              </h2>
            </Reveal>

            <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/90 backdrop-blur-xl p-8 lg:p-12 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Fotografía de Arturo */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-border/80 bg-muted shadow-2xl group">
                    <img
                      src={arturoImg}
                      alt="Arturo Urbina - CEO & Fundador de SiteLabs"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Resumen / Biografía de Arturo */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>CEO & Fundador</span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold text-foreground sm:text-4xl">
                      Arturo Urbina
                    </h3>
                    <p className="text-base font-semibold text-primary mt-1">
                      Fundador & Director de Tecnología en SiteLabs
                    </p>
                  </div>

                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    Arturo Urbina fundó SiteLabs con la convicción de que la presencia web de una
                    empresa no debe ser una tarjeta de presentación estática, sino una máquina de
                    crecimiento de alto rendimiento. Apasionado por la arquitectura de software, la
                    optimización extrema y la integración de Inteligencia Artificial, lidera la
                    visión técnica y creativa de cada proyecto para asegurar resultados
                    excepcionales.
                  </p>

                  <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5 relative">
                    <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/15" />
                    <p className="text-sm font-medium italic text-foreground/90">
                      “Nuestra meta es simple: que tu marca destaque con elegancia, cargue a
                      velocidad luz y convierta con máxima precisión.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Equipo SiteLabs (Estructura lista para futuros integrantes) */}
          <div className="mt-28">
            <Reveal className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-primary uppercase tracking-widest">
                Talento & Equipo
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                El Equipo de SiteLabs
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Un laboratorio en constante evolución. Conoce las áreas y especialistas que hacen
                posible cada proyecto.
              </p>
            </Reveal>

            {/* Grid de miembros del equipo con slots preparados para crecer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Slot futuro 1: Únete al equipo */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-dashed border-primary/40 bg-card/50 p-8 text-center transition-all duration-300 hover:border-primary hover:bg-card/80 shadow-sm">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 mb-4 group-hover:scale-110 transition-transform">
                    <UserPlus className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Próximo Integrante</h3>
                  <p className="text-xs text-primary font-semibold mt-1">
                    Desarrollo & Creatividad
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    Estamos en búsqueda constante de talento excepcional para sumarse al
                    laboratorio.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/40">
                  <a
                    href="/#contacto"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
                  >
                    <span>Unirme a SiteLabs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Slot futuro 2: Especialistas en IA */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-dashed border-border/80 bg-card/40 p-8 text-center transition-all duration-300 hover:border-primary/40 hover:bg-card/70 shadow-sm">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-muted-foreground border border-border/80 mb-4 group-hover:scale-110 transition-transform">
                    <Bot className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Ingeniería de IA</h3>
                  <p className="text-xs text-muted-foreground font-medium mt-1">
                    Agentes & Automatizaciones
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    Integración constante de nuevos modelos y herramientas de inteligencia
                    artificial.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/40">
                  <span className="text-xs font-medium text-muted-foreground">
                    Posición en desarrollo
                  </span>
                </div>
              </div>

              {/* Slot futuro 3: UI/UX & Motion */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-dashed border-border/80 bg-card/40 p-8 text-center transition-all duration-300 hover:border-primary/40 hover:bg-card/70 shadow-sm">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-muted-foreground border border-border/80 mb-4 group-hover:scale-110 transition-transform">
                    <Palette className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Diseño UI/UX & Motion</h3>
                  <p className="text-xs text-muted-foreground font-medium mt-1">
                    Experiencia & Marca
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    Creación de interfaces fluidas, animaciones micro-interactivas y sistemas de
                    diseño.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/40">
                  <span className="text-xs font-medium text-muted-foreground">
                    Posición en desarrollo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Nuestros Pilares */}
          <div className="mt-28">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-medium text-primary uppercase tracking-widest">
                Nuestros Pilares
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                ¿Qué nos diferencia en cada proyecto?
              </h2>
            </Reveal>

            <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pil) => (
                <StaggerItem key={pil.title}>
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <pil.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-6 text-lg font-semibold text-foreground">{pil.title}</h3>
                      <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {pil.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Manifiesto / Cultura */}
          <div className="mt-28 rounded-3xl border border-border/80 bg-card/90 backdrop-blur-xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold mb-4">
                <Award className="w-3.5 h-3.5" />
                <span>Manifiesto SiteLabs</span>
              </div>
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                No hacemos sitios estáticos. Creamos activos digitales de alto rendimiento.
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Creemos que la web de tu empresa debe ser su activo más valioso: un canal en vivo
                que atrae, convence y convierte de manera automática. Integramos las mejores
                tecnologías modernas con diseño centrado en conversión.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-foreground/90 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span>Código 100% Personalizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-primary" />
                  <span>Sin plantillas genéricas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Soporte directo con creadores</span>
                </div>
              </div>
            </div>
          </div>

          {/* Botón Volver al inicio */}
          <div className="mt-16 flex justify-center">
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
