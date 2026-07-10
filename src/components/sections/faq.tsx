import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";

const faqs = [
  {
    q: "¿Cuánto tarda un proyecto?",
    a: "Depende del alcance. Una landing premium puede estar lista en 2–3 semanas; un producto completo, entre 6 y 12 semanas. Definimos plazos claros desde el descubrimiento.",
  },
  {
    q: "¿Trabajan con empresas fuera de mi país?",
    a: "Sí. Trabajamos en remoto con clientes de distintos países, con reuniones y entregas totalmente digitales.",
  },
  {
    q: "¿Cómo usan la inteligencia artificial?",
    a: "La usamos para acelerar procesos, automatizar tareas y mejorar el producto, siempre supervisada por nuestro equipo. Nunca reemplaza el criterio humano.",
  },
  {
    q: "¿Ofrecen soporte después del lanzamiento?",
    a: "Sí. Todos los planes incluyen soporte, y ofrecemos optimización continua para seguir mejorando resultados en el tiempo.",
  },
  {
    q: "¿El sitio será rápido y optimizado para SEO?",
    a: "Absolutamente. Cuidamos los Core Web Vitals, la accesibilidad y la estructura técnica para posicionar y convertir.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <p className="text-sm font-medium text-primary">FAQ</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Preguntas frecuentes
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const active = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(active ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  data-cursor-hover
                >
                  <span className="text-base font-medium text-foreground">{f.q}</span>
                  <motion.span animate={{ rotate: active ? 45 : 0 }} className="text-primary">
                    <Plus className="h-5 w-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
