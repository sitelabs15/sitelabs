import { Mail, MessageCircle, MapPin, Github, Twitter, Linkedin, Instagram } from "lucide-react";
import { LabMark } from "@/components/lab-mark";
import { MadeWithLoveBadge } from "@/components/made-with-love-badge";

const cols = [
  {
    title: "Servicios",
    links: ["Sitio Web", "Landing Pages", "Branding / Rebranding", "Tiendas en Línea", "Gestión de Tiendas"],
  },
  {
    title: "Empresa",
    links: ["Proceso", "Casos de éxito", "Cotiza", "FAQ", "Contacto"],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 bg-background border-t border-border py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2" data-cursor-hover>
              <LabMark className="h-9 w-9" hoverPlay />
              <span className="text-xl font-bold tracking-tight">SiteLabs</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Un laboratorio de productos digitales. Diseñamos experiencias donde el rendimiento y la
              estética trabajan juntos para hacer crecer negocios.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Red social"
                  data-cursor-hover
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-foreground">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#servicios"
                      data-cursor-hover
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-6 md:justify-start">
            <a href="mailto:hola@sitelabs.dev" className="flex items-center gap-2 hover:text-foreground" data-cursor-hover>
              <Mail className="h-4 w-4 text-primary" /> hola@sitelabs.dev
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-foreground" data-cursor-hover>
              <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Remoto · Global
            </span>
          </div>

          <MadeWithLoveBadge />

          <p>© {new Date().getFullYear()} SiteLabs. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
