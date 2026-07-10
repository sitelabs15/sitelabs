import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Brain, Bot, Wand2, Terminal, Orbit, Workflow } from "lucide-react";

const tools = [
  { icon: Brain, name: "Claude", desc: "Razonamiento y contenido de alta calidad." },
  { icon: Bot, name: "OpenAI", desc: "Modelos de lenguaje y visión de vanguardia." },
  { icon: Wand2, name: "Lovable", desc: "Prototipado y desarrollo acelerado." },
  { icon: Terminal, name: "Cursor", desc: "Ingeniería asistida por IA en tiempo real." },
  { icon: Orbit, name: "Antigravity", desc: "Experimentación y automatización avanzada." },
  { icon: Workflow, name: "Automatizaciones", desc: "Procesos que trabajan mientras tú creces." },
];

export function AISection() {
  return (
    <section className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(138,63,252,0.16), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p
            className="text-sm font-medium"
            style={{ color: "#8A3FFC" }}
          >
            Inteligencia Artificial
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Impulsados por Inteligencia Artificial
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No usamos IA para reemplazar el talento humano. La utilizamos para desarrollar mejores
            productos, acelerar procesos y entregar resultados superiores.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <StaggerItem key={t.name}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(138,63,252,0.4)]">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "rgba(138,63,252,0.35)" }}
                />
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface"
                  style={{ color: "#8A3FFC" }}
                >
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{t.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
