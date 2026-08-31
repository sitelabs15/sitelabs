import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Btn } from "@/components/btn";
import { LabMark } from "@/components/lab-mark";
import { cn } from "@/lib/utils";
import { Bot } from "lucide-react";

const links = [
  { label: "Método", href: "/#proceso" },
  { label: "Soluciones", href: "/#servicios" },
  { label: "Ventajas", href: "/#beneficios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Diagnóstico", href: "/cuestionario" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  function openSupportAgent() {
    window.dispatchEvent(new CustomEvent("open-ai-support"));
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[9980] flex justify-center px-4"
    >
      <nav
        className={cn(
          "mt-4 flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300",
          scrolled
            ? "border border-border/80 bg-background/85 backdrop-blur-xl shadow-xl shadow-black/20"
            : "border border-white/5 bg-background/40 backdrop-blur-md",
        )}
      >
        <a
          href="/"
          className="group flex items-center gap-2 rounded-full p-1 transition-colors"
          aria-label="SiteLabs inicio"
        >
          <LabMark
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
            hoverPlay
          />
          <span className="hidden text-lg font-bold tracking-tight sm:block transition-colors group-hover:text-primary">
            SiteLabs
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative rounded-full px-3 py-1.5 text-xs lg:text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              <span>{l.label}</span>
              <span className="absolute bottom-1 left-3 right-3 h-[1.5px] scale-x-0 bg-primary transition-transform duration-250 ease-out group-hover:scale-x-100" />
            </a>
          ))}

          <button
            type="button"
            onClick={openSupportAgent}
            className="flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm transition-all duration-250 hover:border-primary hover:bg-primary/20 hover:text-foreground hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Bot className="h-3.5 w-3.5 animate-pulse" />
            <span>Soporte IA</span>
          </button>
        </div>

        <div className="hidden md:block">
          <Btn
            as="a"
            href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20para%20mi%20empresa"
            target="_blank"
            rel="noopener noreferrer"
            size="md"
            className="shadow-md shadow-primary/20 hover:shadow-primary/40 text-xs font-semibold px-4 py-2"
          >
            Agendar Consulta
          </Btn>
        </div>

        <button
          type="button"
          className="rounded-full border border-border p-2 md:hidden hover:border-primary/40 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
        >
          <div className="flex h-4 w-5 flex-col justify-between">
            <span
              className={cn(
                "h-0.5 w-full bg-foreground transition-all",
                open && "rotate-45 translate-y-1.5",
              )}
            />
            <span
              className={cn("h-0.5 w-full bg-foreground transition-all", open && "opacity-0")}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-foreground transition-all",
                open && "-rotate-45 -translate-y-1.5",
              )}
            />
          </div>
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass absolute top-20 w-[calc(100%-2rem)] max-w-6xl rounded-2xl p-4 md:hidden shadow-2xl border border-border/80"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openSupportAgent();
              }}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary/10 border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
            >
              <Bot className="h-4 w-4 animate-pulse" />
              <span>Chatear con Soporte IA</span>
            </button>
            <div className="mt-2">
              <Btn
                as="a"
                href="https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20para%20mi%20empresa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                magnetic={false}
              >
                Agendar Consulta
              </Btn>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
