import { Reveal } from "@/components/motion-primitives";

import logoBlopi from "@/assets/marcas/Blopi.png";
import logoAlpha from "@/assets/marcas/Logo alpha.png";
import logoSliders from "@/assets/marcas/Sliders.png";
import logoSpaceWings from "@/assets/marcas/Space wings.png";
import logoBelahome from "@/assets/marcas/belahome.png";
import logoFernanda from "@/assets/marcas/fernanda ainz style.png";
import logoLavotenis from "@/assets/marcas/lavotenis-logo-1.png";
import logoLetrasBlanco from "@/assets/marcas/letras logo blanco.png";
import logoM3M6 from "@/assets/marcas/M3M6Ambiental-logo-1.png";
import logoPipirin from "@/assets/marcas/pipirin-logo-1.png";
import logoViken from "@/assets/marcas/viken.png";
import logoReylim from "@/assets/marcas/Reylim-logo-2-Photoroom.png";
import logoSkybrothers from "@/assets/marcas/skybrothers.png";
import logoProvise from "@/assets/marcas/provise.png";

const marcas = [
  { name: "Blopi", src: logoBlopi, scale: "max-h-10 sm:max-h-12" },
  { name: "Logo Alpha", src: logoAlpha, scale: "max-h-9 sm:max-h-11" },
  { name: "Sliders", src: logoSliders, scale: "max-h-10 sm:max-h-12" },
  { name: "Provise", src: logoProvise, scale: "max-h-9 sm:max-h-11" },
  { name: "Skybrothers", src: logoSkybrothers, scale: "max-h-9 sm:max-h-11" },
  { name: "Space Wings", src: logoSpaceWings, scale: "max-h-8 sm:max-h-10" },
  { name: "Belahome", src: logoBelahome, scale: "max-h-9 sm:max-h-11" },
  { name: "Fernanda Ainz Style", src: logoFernanda, scale: "max-h-9 sm:max-h-11" },
  { name: "Lavotenis", src: logoLavotenis, scale: "max-h-9 sm:max-h-11" },
  { name: "Letras Logo", src: logoLetrasBlanco, scale: "max-h-8 sm:max-h-10" },
  { name: "M3M6", src: logoM3M6, scale: "max-h-9 sm:max-h-11" },
  { name: "Pipirin", src: logoPipirin, scale: "max-h-10 sm:max-h-12" },
  { name: "Viken", src: logoViken, scale: "max-h-9 sm:max-h-11" },
  { name: "Reylim", src: logoReylim, scale: "max-h-9 sm:max-h-11" },
];

export function Logos() {
  return (
    <section className="relative border-y border-border py-14 overflow-hidden">
      <Reveal className="mb-8 text-center" blur={false}>
        <p className="text-xs uppercase tracking-[0.2em] text-foreground/80 font-medium">
          Equipos que confían en nuestro laboratorio
        </p>
      </Reveal>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-14 sm:gap-20 pr-14 sm:pr-20">
          {[...marcas, ...marcas].map((m, i) => (
            <div
              key={`${m.name}-${i}`}
              className="flex h-14 w-32 sm:w-40 shrink-0 items-center justify-center p-2 opacity-80 grayscale contrast-200 brightness-200 transition-all duration-300 hover:opacity-100 hover:grayscale-0 hover:scale-110 hover:brightness-100 cursor-pointer"
              data-cursor-hover
              aria-label={`Logo de ${m.name}`}
            >
              <img
                src={m.src}
                alt={`Logo ${m.name}`}
                className={`w-auto max-w-full ${m.scale} object-contain transition-transform duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
