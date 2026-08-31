import { Check, Calendar, MessageSquare, Video, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { Btn } from "@/components/btn";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.38c0-4.54 3.7-8.24 8.25-8.24zm4.52 11.59c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.18-.54.06s-1.05-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.32z" />
    </svg>
  );
}

const benefits = [
  "Evaluación de canales comerciales, web y embudos actuales",
  "Detección de cuellos de botella y fugas de clientes potenciales",
  "Propuesta clara: Proyecto Setup + Plan mensual de mantenimiento y hosting opcional",
];

export function Pricing() {
  return (
    <section id="cotiza" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">
            Llamada 1 a 1 · Sin Costo
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Reserva una sesión de{" "}
            <span className="relative inline-block highlight-orange font-bold">
              diagnóstico comercial
              <Sparkles className="absolute -top-2.5 -right-4.5 h-4 w-4 text-primary animate-pulse" />
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Llamada breve de 20 a 30 minutos por Zoom, Meet o WhatsApp. Evaluamos tus retos
            comerciales y te decimos con exactitud qué infraestructura necesitas y cuál es el
            paquete de crecimiento adecuado. Sin compromiso.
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
                  <span>Diagnóstico Comercial Gratuito</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-foreground">¿Qué incluye tu sesión?</h3>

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
                    <MessageSquare className="h-3.5 w-3.5 text-primary" /> WhatsApp
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1.5">
                    <Video className="h-3.5 w-3.5 text-primary" /> Zoom / Meet
                  </span>
                </div>

                <div className="mt-8">
                  <Btn
                    as="a"
                    href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20para%20mi%20empresa"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full"
                    size="lg"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>Agendar Consulta</span>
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
