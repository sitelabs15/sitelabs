import { useState, useEffect } from "react";
import { ChemicalBonds } from "@/components/ui/chemical-bonds";
import { isDesktopPointer, prefersReducedMotion } from "@/lib/motion-system";

export function DotMatrixBackground() {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !isDesktopPointer() || prefersReducedMotion()) return;

    let rafId: number;
    let targetX = window.innerWidth / 2;
    let targetY = 300;
    let currentX = targetX;
    let currentY = targetY;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setMousePos({ x: Math.round(currentX), y: Math.round(currentY) });
      rafId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]">
      {/* 1. TOP AMBIENT GLOW (Deep warm orange halo) */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -top-24 h-[550px] w-[1000px] -translate-x-1/2 rounded-full blur-[140px] opacity-70 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 122, 0, 0.28) 0%, rgba(255, 122, 0, 0.05) 50%, transparent 70%)",
        }}
      />

      {/* 2. SECONDARY SUBTLE TECH GLOW (Púrpura IA muy suave a la derecha) */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/4 h-[400px] w-[500px] rounded-full blur-[160px] opacity-35 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(138, 63, 252, 0.20) 0%, transparent 70%)",
        }}
      />

      {/* 3. INTERACTIVE MOUSE SPOTLIGHT (Linear / Raycast effect) */}
      {mousePos && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 122, 0, 0.12), transparent 75%)`,
          }}
        />
      )}

      {/* 4. DOT MATRIX PATTERN (High-precision 28px grid with vignette mask) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.13) 1.25px, transparent 1.25px)",
          backgroundSize: "28px 28px",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, rgba(0,0,0,0.4) 70%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, rgba(0,0,0,0.4) 70%, transparent 100%)",
        }}
      />

      {/* 5. CHEMICAL BONDS & MOLECULAR NETWORK (Enlaces químicos interactivos) */}
      <ChemicalBonds className="opacity-75" quantity={36} maxDistance={140} color="#ff7a00" />

      {/* 6. ORGANIC FILM NOISE */}
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none" />
    </div>
  );
}
