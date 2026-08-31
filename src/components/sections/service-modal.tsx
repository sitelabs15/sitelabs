import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { MessageCircle, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface ServiceDetail {
  icon: LucideIcon;
  pillar?: string;
  pillarBadge?: string;
  title: string;
  desc: string;
  fullDescription: string;
  features: string[];
  images: string[];
}

interface ServiceModalProps {
  service: ServiceDetail | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accentColor?: "orange" | "purple";
  ctaUrl?: string;
}

function ImageCarousel({
  images,
  title,
  isPurple,
}: {
  images: string[];
  title: string;
  isPurple: boolean;
}) {
  const [current, setCurrent] = useState(0);

  function next() {
    setCurrent((c) => (c + 1) % images.length);
  }

  function prev() {
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${title} — imagen ${current + 1}`}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-surface/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-surface"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-surface/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-surface"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === current
                    ? isPurple
                      ? "w-6 bg-[#8A3FFC]"
                      : "w-6 bg-primary"
                    : "w-1.5 bg-foreground/40",
                )}
                aria-label={`Ver imagen ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function ServiceModal({
  service,
  open,
  onOpenChange,
  accentColor = "orange",
  ctaUrl,
}: ServiceModalProps) {
  if (!service) return null;

  const Icon = service.icon;
  const isPurple = accentColor === "purple";

  const whatsappMessage = encodeURIComponent(
    `Hola, me gustaría agendar una consultoría para ${service.title} en mi negocio.`,
  );
  const defaultWhatsappUrl = `https://wa.me/522212829599?text=${whatsappMessage}`;
  const finalCtaUrl =
    ctaUrl || (isPurple ? "https://automatika-nu.vercel.app/" : defaultWhatsappUrl);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[90vh] max-w-2xl overflow-y-auto border-border/60 bg-surface/95 p-0 backdrop-blur-2xl",
          "sm:rounded-2xl",
          isPurple
            ? "[&>button]:z-50 [&>button]:rounded-full [&>button]:border [&>button]:border-border [&>button]:bg-surface/80 [&>button]:p-2 [&>button]:backdrop-blur-sm [&>button]:transition-all [&>button]:hover:border-[#8A3FFC]/50 [&>button]:hover:bg-surface"
            : "[&>button]:z-50 [&>button]:rounded-full [&>button]:border [&>button]:border-border [&>button]:bg-surface/80 [&>button]:p-2 [&>button]:backdrop-blur-sm [&>button]:transition-all [&>button]:hover:border-primary/40 [&>button]:hover:bg-surface",
        )}
      >
        {/* Image gallery */}
        <div className="p-4 pb-0">
          <ImageCarousel images={service.images} title={service.title} isPurple={isPurple} />
        </div>

        {/* Content */}
        <div className="space-y-6 p-6 pt-5">
          <DialogHeader className="space-y-3">
            {service.pillarBadge && (
              <span
                className={cn(
                  "inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border",
                  isPurple
                    ? "border-[#8A3FFC]/30 bg-[#8A3FFC]/10 text-[#8A3FFC]"
                    : "border-primary/30 bg-primary/10 text-primary",
                )}
              >
                {service.pillarBadge}
              </span>
            )}
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                  isPurple
                    ? "border-[#8A3FFC]/30 bg-[#8A3FFC]/10 text-[#8A3FFC]"
                    : "border-primary/30 bg-primary/10 text-primary",
                )}
              >
                <Icon className="h-6 w-6" />
              </div>
              <DialogTitle className="text-2xl font-bold tracking-tight text-foreground">
                {service.title}
              </DialogTitle>
            </div>
            <DialogDescription className="text-base leading-relaxed text-muted-foreground">
              {service.fullDescription}
            </DialogDescription>
          </DialogHeader>

          {/* Features */}
          <div className="space-y-3">
            <h4
              className={cn(
                "text-sm font-semibold uppercase tracking-wider",
                isPurple ? "text-[#8A3FFC]" : "text-primary",
              )}
            >
              Solución y Entregables Clave
            </h4>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <div
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                      isPurple ? "bg-[#8A3FFC]/15 text-[#8A3FFC]" : "bg-primary/15 text-primary",
                    )}
                  >
                    <Check className="h-3 w-3" />
                  </div>
                  <span className="text-sm leading-relaxed text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button */}
          <motion.a
            href={finalCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex w-full items-center justify-center gap-2.5 rounded-xl py-4 text-base font-semibold transition-all duration-300",
              isPurple
                ? "bg-[#8A3FFC] text-white hover:bg-[#7b33e3] hover:shadow-[0_0_40px_-8px_rgba(138,63,252,0.7)]"
                : "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-[0_0_40px_-8px_rgba(255,122,0,0.6)]",
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
          >
            <MessageCircle className="h-5 w-5" />
            <span>Agendar consultoría</span>
          </motion.a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
