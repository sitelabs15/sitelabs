import { motion } from "motion/react";
import { Code2, BarChart3, Sparkles, Palette, Globe, Zap } from "lucide-react";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";

function FloatCard({
  children,
  className,
  delay = 0,
  amp = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amp?: number;
}) {
  return (
    <motion.div
      className={`glass absolute rounded-2xl p-4 ${className ?? ""}`}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: [0, -amp, 0] }}
      transition={{
        opacity: { delay: 0.6 + delay, duration: 0.7 },
        scale: { delay: 0.6 + delay, duration: 0.7 },
        y: { duration: 6 + delay * 2, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* Backgrounds */}
      {/* Backgrounds handled globally */}

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Laboratorio de productos digitales
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-gradient sm:text-6xl lg:text-7xl"
          >
            Diseñamos experiencias digitales que hacen{" "}
            <span className="relative inline-block highlight-orange font-bold uppercase">
              CRECER
              <Sparkles className="absolute -top-3 -right-5 h-5 w-5 text-primary animate-pulse" />
            </span>{" "}
            negocios.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Desarrollamos sitios web premium, branding, inteligencia artificial y estrategias
            digitales para empresas que buscan destacar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Btn as="a" href="#contacto" size="lg">
              Agenda una llamada
            </Btn>
            <Btn as="a" href="#servicios" size="lg" variant="secondary">
              Ver servicios
            </Btn>
          </motion.div>
        </div>

        {/* Tech composition */}
        <div className="relative hidden h-[500px] lg:block" aria-hidden>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <LabMark className="h-40 w-40 opacity-90" hoverPlay />
          </motion.div>

          <FloatCard className="left-0 top-6 w-56" delay={0}>
            <div className="mb-2 flex items-center gap-2 text-primary">
              <Code2 className="h-4 w-4" />
              <span className="text-xs font-medium text-foreground">Código</span>
            </div>
            <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground">
{`export const site =
  build({ speed: 100 });`}
            </pre>
          </FloatCard>

          <FloatCard className="right-0 top-0 w-52" delay={0.6}>
            <div className="mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">Analytics</span>
            </div>
            <div className="flex items-end gap-1.5">
              {[40, 65, 45, 80, 55, 95].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-3 rounded-sm bg-primary/70"
                  initial={{ height: 4 }}
                  animate={{ height: h }}
                  transition={{ delay: 1 + i * 0.08, duration: 0.6 }}
                />
              ))}
            </div>
          </FloatCard>

          <FloatCard className="bottom-16 right-4 w-56" delay={1} amp={18}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: "#8A3FFC" }} />
              <span className="text-xs font-medium text-foreground">AI Assistant</span>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              Optimizando conversión en tiempo real…
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "#8A3FFC" }}
                animate={{ width: ["10%", "90%", "10%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </FloatCard>

          <FloatCard className="bottom-4 left-2 flex w-auto items-center gap-3" delay={0.3}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">Website</p>
              <p className="text-[10px] text-muted-foreground">99 / 100 Lighthouse</p>
            </div>
          </FloatCard>

          <FloatCard className="left-8 top-1/2 flex w-auto items-center gap-2" delay={1.3}>
            <Palette className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Branding</span>
          </FloatCard>

          <FloatCard className="right-16 top-1/2 flex w-auto items-center gap-2" delay={0.9}>
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Motion</span>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}
