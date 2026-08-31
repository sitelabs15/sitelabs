import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { QuestionnaireContainer } from "@/components/cuestionario/questionnaire-container";
import { Sparkles, ShieldCheck, Zap, Compass, ArrowRight, Clock, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/cuestionario")({
  head: () => ({
    meta: [
      { title: "Diagnóstico Digital & Comercial — SiteLabs" },
      {
        name: "description",
        content:
          "Descubre qué solución digital necesita exactamente tu negocio. Diagnóstico inteligente que evalúa 12 servicios para recomendarte el plan ideal.",
      },
    ],
  }),
  component: CuestionarioPage,
});

const trustPillars = [
  {
    icon: Compass,
    title: "Diagnóstico Inteligente",
    desc: "Evaluación técnica de 10 puntos clave de tu modelo de negocio.",
  },
  {
    icon: Zap,
    title: "Recomendación Inmediata",
    desc: "Sin esperas: obtén tu plan sugerido con entregables específicos.",
  },
  {
    icon: ShieldCheck,
    title: "100% Gratuito y Confidencial",
    desc: "Resultados claros, honestos y orientados al retorno de inversión.",
  },
];

const quickBadges = [
  { icon: Clock, label: "~2 minutos" },
  { icon: FileText, label: "10 preguntas clave" },
  { icon: Zap, label: "Resultados instantáneos" },
  { icon: Sparkles, label: "Reporte PDF descargable" },
];

function CuestionarioPage() {
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    window.scrollTo({ top: 100, behavior: "smooth" });
  };

  const handleRestart = () => {
    setStarted(false);
    window.scrollTo({ top: 100, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 sm:pt-28 pb-16">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="hero-welcome"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, height: 0, overflow: "hidden" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Page Header Hero */}
              <section className="relative overflow-hidden pt-6 pb-6">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary mb-4"
                  >
                    <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                    <span>Herramienta de Consultoría Digital</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gradient max-w-3xl mx-auto"
                  >
                    Descubre qué necesita realmente tu negocio para{" "}
                    <span className="text-gradient-orange">vender más</span>.
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-4 text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                  >
                    No elijas a ciegas. Cuéntanos sobre tu situación actual y nuestro sistema
                    evaluará automáticamente los 12 pilares digitales para recomendarte la solución
                    ideal.
                  </motion.p>

                  {/* Quick Feature Badges */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
                  >
                    {quickBadges.map((badge, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/60 px-3 py-1 text-xs text-muted-foreground font-medium"
                      >
                        <badge.icon className="h-3.5 w-3.5 text-primary" />
                        <span>{badge.label}</span>
                      </div>
                    ))}
                  </motion.div>

                  {/* Big Action Button to Start Questionnaire */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                    className="mt-9 flex justify-center"
                  >
                    <button
                      type="button"
                      onClick={handleStart}
                      className="group relative inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-base sm:text-lg font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-300 hover:bg-primary-hover hover:scale-105 hover:shadow-primary/50 active:scale-95 cursor-pointer"
                    >
                      <Sparkles className="h-5 w-5 animate-pulse" />
                      <span>Iniciar Diagnóstico Gratuito</span>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                </div>
              </section>

              {/* Trust Badges */}
              <section className="mt-8 mx-auto max-w-5xl px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-border/60 pt-10">
                  {trustPillars.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-2xl border border-border/40 bg-card/40 p-4.5 backdrop-blur-sm"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="questionnaire-active"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative"
            >
              <QuestionnaireContainer onResetToWelcome={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
