import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";

const steps = [
  { n: "01", title: "Descubrimiento", desc: "Entendemos negocio, audiencia y objetivos." },
  { n: "02", title: "Estrategia", desc: "Definimos el camino con métricas claras." },
  { n: "03", title: "Diseño", desc: "Interfaces con jerarquía y propósito." },
  { n: "04", title: "Desarrollo", desc: "Código limpio, rápido y escalable." },
  { n: "05", title: "IA", desc: "Automatizamos y potenciamos el producto." },
  { n: "06", title: "Testing", desc: "Validamos calidad, velocidad y accesibilidad." },
  { n: "07", title: "Lanzamiento", desc: "Publicamos con confianza y control." },
  { n: "08", title: "Optimización", desc: "Mejoramos con datos, de forma continua." },
];

export function Process() {
  return (
    <section id="proceso" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Proceso</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            De la idea al crecimiento, sin fricción
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <StaggerItem key={s.n}>
              <div className="group relative h-full rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40">
                <span className="font-mono text-sm text-primary">{s.n}</span>
                <div className="mt-4 h-px w-full bg-border">
                  <span className="block h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                {i < steps.length - 1 && (
                  <span className="pointer-events-none absolute -right-2 top-8 hidden text-primary/40 lg:block">
                    →
                  </span>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
