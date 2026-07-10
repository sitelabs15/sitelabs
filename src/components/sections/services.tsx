import {
  Globe,
  LayoutTemplate,
  Palette,
  Video,
  Clapperboard,
  Mail,
  Megaphone,
  PenLine,
  Rocket,
  HandCoins,
  Send,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { TiltCard } from "@/components/interactive";

const services = [
  { icon: Globe, title: "Website", desc: "Sitios rápidos, escalables y medibles, construidos para convertir." },
  { icon: LayoutTemplate, title: "Landing Pages", desc: "Páginas de alto rendimiento diseñadas alrededor de una sola acción." },
  { icon: Palette, title: "Branding", desc: "Identidades coherentes que comunican confianza desde el primer segundo." },
  { icon: Video, title: "Video", desc: "Piezas audiovisuales que cuentan tu producto con claridad y ritmo." },
  { icon: Clapperboard, title: "Animation", desc: "Movimiento con intención: microinteracciones y motion de marca." },
  { icon: Mail, title: "Email Marketing", desc: "Flujos automatizados que nutren y reactivan a tu audiencia." },
  { icon: Megaphone, title: "Paid Media", desc: "Campañas de pago optimizadas por datos, no por corazonadas." },
  { icon: PenLine, title: "Copywriting", desc: "Mensajes precisos que conectan y empujan a la decisión." },
  { icon: Rocket, title: "Campaigns", desc: "Estrategias integrales de lanzamiento con objetivos claros." },
  { icon: HandCoins, title: "Donation Forms", desc: "Formularios de donación diseñados para maximizar el aporte." },
  { icon: Send, title: "Direct Mail", desc: "Comunicación directa que integra lo físico con lo digital." },
];

export function Services() {
  return (
    <section id="servicios" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Servicios</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Un laboratorio completo para tu presencia digital
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Cada disciplina trabaja conectada. Diseñamos interfaces donde el rendimiento y la
            estética trabajan juntos.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <TiltCard className="h-full p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-primary transition-colors duration-300 group-hover:border-primary/40">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
