import { Reveal } from "@/components/motion-primitives";

const brands = [
  "Nordvault",
  "Lumen",
  "Aperture",
  "Northwind",
  "Cobalt",
  "Evergreen",
  "Monolith",
  "Quantia",
];

export function Logos() {
  return (
    <section className="relative border-y border-border py-14">
      <Reveal className="mb-8 text-center" blur={false}>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Equipos que confían en nuestro laboratorio
        </p>
      </Reveal>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-2xl font-semibold text-muted-foreground/40 transition-colors duration-300 hover:text-foreground"
              data-cursor-hover
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
