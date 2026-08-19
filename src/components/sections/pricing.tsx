import { Check, Calendar, MessageSquare, Video, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { Btn } from "@/components/btn";

const benefits = [
  "Análisis completo de tu negocio",
  "Presupuesto real de los servicios que necesites",
  "Plan de acción personalizado",
];

export function Pricing() {
  return (
    <section id="cotiza" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Contáctanos</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Reserva una sesión{" "}
            <span className="relative inline-block highlight-orange font-bold">
              personalizada
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Reserva una sesión por mensaje, llamada o videollamada en Zoom o Meet. Analizamos tu caso, te damos un presupuesto real y un plan de acción personalizado. El tiempo que necesites.
          </p>
        </Reveal>

        <Reveal className="mt-14 mx-auto max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-card p-8 sm:p-12 shadow-[0_0_80px_-20px_rgba(255,122,0,0.35)]">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="flex items-center gap-3 text-sm font-medium text-primary">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <span>Sesión 1 a 1 sin compromiso</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-foreground">
                  ¿Qué incluye tu sesión?
                </h3>

                <ul className="mt-6 space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur">
                <p className="text-sm font-medium text-foreground text-center">
                  Elige tu canal preferido:
                </p>

                <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5">
                    <MessageSquare className="h-3.5 w-3.5 text-primary" /> Mensaje
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5">
                    <Video className="h-3.5 w-3.5 text-primary" /> Zoom / Meet
                  </span>
                </div>

                <div className="mt-8">
                  <Btn
                    as="a"
                    href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full"
                    size="lg"
                  >
                    Agendar mi sesión
                  </Btn>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
