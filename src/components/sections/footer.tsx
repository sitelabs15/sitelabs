import { Mail, MessageCircle, MapPin, Linkedin, Instagram, Youtube } from "lucide-react";
import { LabMark } from "@/components/lab-mark";
import { MadeWithLoveBadge } from "@/components/made-with-love-badge";

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TiktokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.05.85.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.86-.48z" />
    </svg>
  );
}

const socialLinks = [
  { label: "X", icon: XIcon, href: "#" },
  { label: "TikTok", icon: TiktokIcon, href: "#" },
  { label: "YouTube", icon: Youtube, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
];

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
            <a href="/" className="flex items-center gap-2" data-cursor-hover>
              <LabMark className="h-9 w-9" hoverPlay />
              <span className="text-xl font-bold tracking-tight">SiteLabs</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Un laboratorio de productos digitales. Diseñamos experiencias donde el rendimiento y la
              estética trabajan juntos para hacer crecer negocios.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  data-cursor-hover
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:text-primary hover:scale-105"
                >
                  <item.icon className="h-4 w-4" />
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
                      href="/#servicios"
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
