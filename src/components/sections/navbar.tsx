import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";
import logo from "@/assets/logo-full-white.png.asset.json";
import { cn } from "@/lib/utils";

import { Bot, Sparkles } from "lucide-react";

const links = [
  { label: "Proyectos", href: "/proyectos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Cotiza", href: "/#cotiza" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  function openSupportAgent() {
    window.dispatchEvent(new CustomEvent("open-ai-support"));
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[9980] flex justify-center px-4"
    >
      <nav
        className={cn(
          "mt-4 flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500",
          scrolled ? "glass shadow-lg" : "border border-transparent bg-transparent",
        )}
      >
        <a href="/" className="flex items-center gap-2" data-cursor-hover aria-label="SiteLabs inicio">
          <LabMark className="h-8 w-8" hoverPlay />
          <span className="hidden text-lg font-bold tracking-tight sm:block">SiteLabs</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor-hover
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}

          <button
            onClick={openSupportAgent}
            data-cursor-hover
            className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:text-foreground"
          >
            <Bot className="h-3.5 w-3.5 animate-pulse" />
            <span>Soporte IA</span>
          </button>
        </div>

        <div className="hidden md:block">
          <Btn as="a" href="#contacto" size="md">
            Agenda una llamada
          </Btn>
        </div>

        <button
          className="rounded-full border border-border p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
          data-cursor-hover
        >
          <div className="flex h-4 w-5 flex-col justify-between">
            <span className="h-0.5 w-full bg-foreground" />
            <span className="h-0.5 w-full bg-foreground" />
            <span className="h-0.5 w-full bg-foreground" />
          </div>
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute top-20 w-[calc(100%-2rem)] max-w-6xl rounded-2xl p-4 md:hidden"
        >
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openSupportAgent();
              }}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary/10 border border-primary/30 px-4 py-3 text-sm font-semibold text-primary hover:bg-primary/20"
            >
              <Bot className="h-4 w-4 animate-pulse" />
              <span>Chatear con Soporte IA</span>
            </button>
            <div className="mt-2">
              <Btn as="a" href="#contacto" className="w-full" magnetic={false}>
                Agenda una llamada
              </Btn>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
