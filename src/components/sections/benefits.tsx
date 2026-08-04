import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Counter } from "@/components/counter";
import { TrendingUp, Sparkles, Search, Gauge, Layers, Cpu } from "lucide-react";

const benefits = [
  { icon: TrendingUp, title: "Mayor conversión", desc: "Cada elemento diseñado para guiar a la acción." },
  { icon: Sparkles, title: "Mejor experiencia", desc: "Interacciones fluidas que generan confianza." },
  { icon: Search, title: "SEO técnico", desc: "Estructura optimizada para posicionar y crecer." },
  { icon: Gauge, title: "Velocidad", desc: "Core Web Vitals cuidados hasta el último byte." },
  { icon: Layers, title: "Escalabilidad", desc: "Arquitectura preparada para crecer contigo." },
  { icon: Cpu, title: "Automatización", desc: "Procesos con IA que ahorran tiempo real." },
];

const stats = [
  { to: 98, suffix: "", label: "Puntaje Lighthouse promedio" },
  { to: 3, suffix: "x", label: "Aumento medio en conversión" },
  { to: 40, suffix: "+", label: "Productos digitales lanzados" },
  { to: 100, suffix: "%", label: "Enfoque en resultados" },
];

export function Benefits() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Beneficios</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            La tecnología solo tiene valor cuando produce{" "}
            <span className="relative inline-block highlight-orange font-bold">
              resultados
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <StaggerItem key={b.title}>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-20 grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-semibold text-primary sm:text-5xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
