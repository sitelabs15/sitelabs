import { useRef, useEffect } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  Linkedin,
  Instagram,
  Youtube,
  ArrowRight,
} from "lucide-react";
import { LabMark } from "@/components/lab-mark";
import { MadeWithLoveBadge } from "@/components/made-with-love-badge";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion-system";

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
    title: "3 Pilares de Solución",
    links: [
      { label: "Pilar 1: Presencia e Identidad", href: "/#servicios" },
      { label: "Pilar 2: Atracción & SEO", href: "/#servicios" },
      { label: "Pilar 3: Conversión & IA", href: "/#servicios" },
      { label: "Google Maps & Tarjetas NFC", href: "/#servicios" },
      { label: "Automatizaciones con IA", href: "/#ia-automatizaciones" },
    ],
  },
  {
    title: "Metodología",
    links: [
      { label: "El Embudo SiteLabs", href: "/#proceso" },
      { label: "Ventajas SiteLabs", href: "/#beneficios" },
      { label: "Casos de Éxito", href: "/proyectos" },
      { label: "Diagnóstico Comercial", href: "/cuestionario" },
      { label: "Preguntas Frecuentes", href: "/#faq" },
    ],
  },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(".footer-anim-item", { opacity: 1, y: 0 });
        return;
      }

      ScrollTrigger.create({
        trigger: footerRef.current,
        start: "top 92%",
        once: true,
        animation: gsap.fromTo(
          ".footer-anim-item",
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
          },
        ),
      });
    }, footerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="relative z-10 bg-background border-t border-border py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="footer-anim-item lg:col-span-2 opacity-0 will-change-transform">
            <a href="/" className="flex items-center gap-2 group w-fit" data-cursor-hover>
              <LabMark
                className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
                hoverPlay
              />
              <span className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                SiteLabs
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Tu Departamento Digital Externo · Laboratorio de sitios en internet. Combinamos
              Proyectos Setup de infraestructura sólida con Paquetes Mensuales de crecimiento
              continuo adaptados 100% a tu medida.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  data-cursor-hover
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:scale-105"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="footer-anim-item opacity-0 will-change-transform">
              <h4 className="text-sm font-semibold text-foreground tracking-wide uppercase">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      data-cursor-hover
                      className="group relative inline-flex items-center text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      <span className="relative pb-0.5">
                        {l.label}
                        <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300 ease-out group-hover:w-full" />
                      </span>
                      <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-1.5 text-primary ml-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-anim-item mt-12 flex flex-col items-center gap-6 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between opacity-0 will-change-transform">
          <div className="flex flex-wrap items-center justify-center gap-6 md:justify-start">
            <a
              href="mailto:contacto@sitelabs.com.mx"
              className="flex items-center gap-2 hover:text-foreground transition-colors group"
              data-cursor-hover
            >
              <Mail className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              <span>contacto@sitelabs.com.mx</span>
            </a>
            <a
              href="https://wa.me/522212829599"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground transition-colors group"
              data-cursor-hover
            >
              <MessageCircle className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              <span>WhatsApp</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Remoto · Global
            </span>
          </div>

          <MadeWithLoveBadge />

          <p className="text-xs text-muted-foreground/80">
            © {new Date().getFullYear()} SiteLabs. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
