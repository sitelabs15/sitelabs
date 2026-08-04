import { Reveal } from "@/components/motion-primitives";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";
import { Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section id="contacto" className="relative overflow-hidden py-32">
      {/* Background handled globally */}

      <Reveal className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="flex justify-center">
          <LabMark className="h-16 w-16" hoverPlay />
        </div>
        <h2 className="mt-8 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-6xl">
          ¿Listo para construir algo{" "}
          <span className="relative inline-block highlight-orange font-bold">
            extraordinario
            <Sparkles className="absolute -top-3 -right-5 h-5 w-5 text-primary animate-pulse" />
          </span>
          ?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          Transformemos tu idea en una experiencia digital diseñada para crecer.
        </p>
        <div className="mt-10 flex justify-center">
          <Btn as="a" href="#contacto" size="lg">
            Agenda una llamada
          </Btn>
        </div>
      </Reveal>
    </section>
  );
}
