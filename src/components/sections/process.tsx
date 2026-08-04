import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare,
  Palette,
  Code2,
  Rocket,
  CheckCircle2,
  FolderKanban,
  Heart,
  Layers,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { Btn } from "@/components/btn";
import { cn } from "@/lib/utils";

interface Phase {
  id: string;
  phaseNum: string;
  title: string;
  desc: string;
  icon: typeof MessageSquare;
  chips: string[];
  nodeLabel: string;
}

const PHASES: Phase[] = [
  {
    id: "consultoria",
    phaseNum: "FASE 01",
    title: "Consultoría & Descubrimiento",
    desc: "Te escuchamos y entendemos qué necesitas. Analizamos tu negocio, caso de uso y te damos un presupuesto real.",
    icon: MessageSquare,
    chips: ["Videollamada 1 a 1", "Estudio de tu proyecto", "Presupuesto personalizado"],
    nodeLabel: "Consulta",
  },
  {
    id: "estrategia",
    phaseNum: "FASE 02",
    title: "Estrategia & Diseño UI/UX",
    desc: "Decidimos estructura, estética y funcionalidades. Wireframes interactivos, sistema de marca y mapa de contenido.",
    icon: Palette,
    chips: ["Wireframes interactivos", "Paleta de colores", "Aprobación de cliente"],
    nodeLabel: "Diseño",
  },
  {
    id: "desarrollo",
    phaseNum: "FASE 03",
    title: "Desarrollo & Integración IA",
    desc: "Convertimos el plan en realidad. Código optimizado, arquitectura escalable, diseño responsive y agentes de IA.",
    icon: Code2,
    chips: ["Código limpio", "100% responsive", "Pruebas en tiempo real"],
    nodeLabel: "Dev & IA",
  },
  {
    id: "lanzamiento",
    phaseNum: "FASE 04",
    title: "Lanzamiento & Crecimiento",
    desc: "Publicamos tu producto web y te enseñamos a operarlo. Dominio, hosting, analítica y soporte continuo.",
    icon: Rocket,
    chips: ["Dominio + hosting", "Tutorial personalizado", "Soporte post-lanzamiento"],
    nodeLabel: "Launch",
  },
];

export function Process() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activePhase = PHASES[activeStepIndex];

  return (
    <section id="proceso" className="relative py-28 overflow-hidden">
      {/* Background glow ambient */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px] opacity-20 bg-primary/30" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span>Proceso</span>
          </div>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
            Cómo{" "}
            <span className="relative inline-block highlight-orange font-bold">
              trabajamos
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            4 fases simples. Resultados claros. Tú siempre tienes el control.
          </p>
        </Reveal>

        {/* Two-Column Process Layout */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Vertical Timeline Steps */}
          <div className="relative lg:col-span-7 space-y-8">
            {/* Vertical Connecting Line */}
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-border/80" />
            <div
              className="absolute left-6 top-8 w-0.5 bg-gradient-to-b from-primary via-orange-400 to-primary transition-all duration-500"
              style={{
                height: `${((activeStepIndex + 0.5) / PHASES.length) * 100}%`,
              }}
            />

            {PHASES.map((phase, idx) => {
              const isActive = activeStepIndex === idx;
              const IconComp = phase.icon;

              return (
                <motion.div
                  key={phase.id}
                  onClick={() => setActiveStepIndex(idx)}
                  onMouseEnter={() => setActiveStepIndex(idx)}
                  className={cn(
                    "group relative flex items-start gap-5 rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer border",
                    isActive
                      ? "border-primary/40 bg-card/90 shadow-[0_0_30px_-10px_rgba(255,122,0,0.25)] backdrop-blur-xl"
                      : "border-transparent bg-card/30 hover:bg-card/60 hover:border-border/60"
                  )}
                  data-cursor-hover
                >
                  {/* Icon Badge on Timeline */}
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 shadow-md",
                      isActive
                        ? "bg-gradient-to-br from-primary to-orange-600 text-primary-foreground shadow-[0_0_20px_rgba(255,122,0,0.5)] scale-110"
                        : "bg-surface border border-border/80 text-muted-foreground group-hover:text-foreground group-hover:border-primary/30"
                    )}
                  >
                    <IconComp className="h-5 w-5" />
                  </div>

                  {/* Content Info */}
                  <div className="flex-1">
                    <span
                      className={cn(
                        "text-[11px] font-bold uppercase tracking-wider transition-colors",
                        isActive ? "text-primary" : "text-muted-foreground/70"
                      )}
                    >
                      {phase.phaseNum}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-foreground tracking-tight">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {phase.desc}
                    </p>

                    {/* Pill Chips */}
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {phase.chips.map((chip) => (
                        <span
                          key={chip}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium border transition-all duration-300",
                            isActive
                              ? "border-primary/40 bg-primary/10 text-primary"
                              : "border-border/60 bg-surface/60 text-muted-foreground"
                          )}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Bottom CTA Button */}
            <div className="pt-4 pl-3">
              <Btn as="a" href="#contacto" size="lg" className="w-full sm:w-auto">
                <span>Agenda una llamada de diagnóstico</span>
                <ArrowRight className="h-4 w-4" />
              </Btn>
            </div>
          </div>

          {/* Right Column: Interactive Diagram Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-primary/30 bg-card/90 p-6 sm:p-8 shadow-[0_0_50px_-15px_rgba(255,122,0,0.25)] backdrop-blur-2xl">
              {/* Top Diagram Node Pills */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {PHASES.map((p, idx) => {
                  const isNodeActive = activeStepIndex === idx;
                  const NodeIcon = p.icon;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveStepIndex(idx)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-[11px] font-semibold transition-all duration-300",
                        isNodeActive
                          ? "border-primary bg-primary/20 text-primary shadow-[0_0_15px_rgba(255,122,0,0.4)] scale-105"
                          : "border-border/60 bg-surface/80 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      )}
                    >
                      <NodeIcon className="h-4 w-4" />
                      <span className="truncate w-full">{p.nodeLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Connecting Tree Lines (SVG) */}
              <div className="relative h-12 w-full my-2">
                <svg className="h-full w-full stroke-primary/40" viewBox="0 0 300 48" fill="none">
                  <path d="M 37.5 0 L 37.5 16 Q 37.5 24 50 24 L 150 24" strokeWidth="1.5" />
                  <path d="M 112.5 0 L 112.5 16 Q 112.5 24 125 24 L 150 24" strokeWidth="1.5" />
                  <path d="M 187.5 0 L 187.5 16 Q 187.5 24 175 24 L 150 24" strokeWidth="1.5" />
                  <path d="M 262.5 0 L 262.5 16 Q 262.5 24 250 24 L 150 24" strokeWidth="1.5" />
                  <path d="M 150 24 L 150 48" strokeWidth="2" stroke="#ff7a00" className="animate-pulse" />
                </svg>
              </div>

              {/* Central Process Hub Box */}
              <div className="relative rounded-2xl border border-border/80 bg-surface/90 p-6 backdrop-blur-xl text-center space-y-6 shadow-inner">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  <span>Tu proyecto, paso a paso</span>
                </div>

                {/* Sub Nodes Flow */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs font-medium text-foreground">
                    <Heart className="h-4 w-4 text-rose-500 fill-rose-500/20" />
                    <span>Tu marca</span>
                  </div>

                  <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs font-medium text-foreground">
                    <FolderKanban className="h-4 w-4 text-amber-400" />
                    <span>En progreso</span>
                  </div>
                </div>

                {/* Active Phase Dynamic Highlight Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhase.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-b from-primary/20 to-primary/5 p-5 text-center shadow-lg"
                  >
                    <div className="absolute -top-12 -left-12 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                        <activePhase.icon className="h-6 w-6" />
                      </div>
                      <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-primary">
                        {activePhase.phaseNum} En Ejecución
                      </span>
                      <h4 className="mt-1 text-base font-bold text-foreground">
                        {activePhase.title}
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {activePhase.desc}
                      </p>
                    </div>

                    {/* Concentric Glow Rings */}
                    <div className="mt-4 flex justify-center items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                      <span className="text-[11px] font-mono font-bold text-primary">
                        PRODUCTO DIGITAL SITE LABS
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
