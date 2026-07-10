import { Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Btn } from "@/components/btn";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Startup",
    price: "32,000",
    desc: "Para lanzar con una base sólida y profesional.",
    features: [
      "Landing page premium",
      "Diseño a medida",
      "SEO técnico esencial",
      "Optimización de velocidad",
      "Soporte 30 días",
    ],
    featured: false,
  },
  {
    name: "Professional",
    price: "84,000",
    desc: "Para empresas que buscan crecer con estrategia.",
    features: [
      "Sitio web multipágina",
      "Branding + identidad",
      "Integraciones e IA básica",
      "Analítica y tracking",
      "Automatizaciones",
      "Soporte 90 días",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "A medida",
    desc: "Producto digital completo, sin límites.",
    features: [
      "Producto/plataforma a medida",
      "IA avanzada y automatización",
      "Campañas y paid media",
      "Optimización continua (CRO)",
      "Equipo dedicado",
      "Soporte prioritario",
    ],
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="planes" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Planes</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Inversión clara, resultados medibles
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <StaggerItem key={p.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300",
                  p.featured
                    ? "border-primary/50 bg-card shadow-[0_0_60px_-20px_rgba(255,122,0,0.5)]"
                    : "border-border bg-card hover:border-primary/30",
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Más elegido
                  </span>
                )}
                <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-6 flex items-end gap-1">
                  {p.price !== "A medida" && <span className="text-lg text-muted-foreground">$</span>}
                  <span className="text-4xl font-semibold text-foreground">{p.price}</span>
                  {p.price !== "A medida" && <span className="mb-1 text-sm text-muted-foreground">MXN</span>}
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Btn
                    as="a"
                    href="#contacto"
                    variant={p.featured ? "primary" : "secondary"}
                    className="w-full"
                    magnetic={false}
                  >
                    Agenda una llamada
                  </Btn>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
