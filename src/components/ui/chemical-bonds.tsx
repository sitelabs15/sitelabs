"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/motion-system";

interface ChemicalBondsProps {
  className?: string;
  quantity?: number;
  maxDistance?: number;
  color?: string;
  secondaryColor?: string;
}

interface AtomNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  label?: string;
  isDoubleBondNode?: boolean;
}

interface MoleculeStructure {
  x: number;
  y: number;
  radius: number;
  rotation: number;
  rotSpeed: number;
  vx: number;
  vy: number;
  alpha: number;
}

const CHEMICAL_LABELS = ["OH", "NH₂", "N", "CH₃", "O", "C", "Labs", "H₃C", "N⁺"];

export function ChemicalBonds({
  className = "",
  quantity = 40,
  maxDistance = 140,
  color = "#ff7a00",
  secondaryColor = "#38bdf8",
}: ChemicalBondsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = containerRef.current.offsetWidth;
    let height = containerRef.current.offsetHeight;

    const mouse = { x: -1000, y: -1000, active: false };

    const resize = () => {
      if (!containerRef.current || !canvas) return;
      width = containerRef.current.offsetWidth;
      height = containerRef.current.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    resize();

    // Generate atomic nodes
    const atoms: AtomNode[] = [];
    for (let i = 0; i < quantity; i++) {
      atoms.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.2 + 2,
        alpha: Math.random() * 0.5 + 0.2,
        targetAlpha: Math.random() * 0.6 + 0.25,
        label:
          Math.random() > 0.65
            ? CHEMICAL_LABELS[Math.floor(Math.random() * CHEMICAL_LABELS.length)]
            : undefined,
        isDoubleBondNode: Math.random() > 0.75,
      });
    }

    // Generate floating benzene / hexagonal rings
    const rings: MoleculeStructure[] = [];
    const ringCount = Math.max(3, Math.floor(width / 450));
    for (let i = 0; i < ringCount; i++) {
      rings.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 25 + 28,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.003,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.18 + 0.08,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resize, { passive: true });

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Hexagonal Chemical Rings (Benzene Rings)
      rings.forEach((ring) => {
        ring.x += ring.vx;
        ring.y += ring.vy;
        ring.rotation += ring.rotSpeed;

        if (ring.x < -ring.radius) ring.x = width + ring.radius;
        if (ring.x > width + ring.radius) ring.x = -ring.radius;
        if (ring.y < -ring.radius) ring.y = height + ring.radius;
        if (ring.y > height + ring.radius) ring.y = -ring.radius;

        ctx.save();
        ctx.translate(ring.x, ring.y);
        ctx.rotate(ring.rotation);

        // Outer Hexagon
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const angle = (s * Math.PI) / 3;
          const px = ring.radius * Math.cos(angle);
          const py = ring.radius * Math.sin(angle);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(255, 122, 0, ${ring.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Inner Circle / Aromatic delocalization
        ctx.beginPath();
        ctx.arc(0, 0, ring.radius * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 122, 0, ${ring.alpha * 0.6})`;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Vertices dots
        for (let s = 0; s < 6; s++) {
          const angle = (s * Math.PI) / 3;
          const px = ring.radius * Math.cos(angle);
          const py = ring.radius * Math.sin(angle);
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${ring.alpha * 1.8})`;
          ctx.fill();
        }

        ctx.restore();
      });

      // 2. Draw Bonds (Lines between nearby atoms)
      const len = atoms.length;
      for (let i = 0; i < len; i++) {
        for (let j = i + 1; j < len; j++) {
          const dx = atoms[i].x - atoms[j].x;
          const dy = atoms[i].y - atoms[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const bondAlpha = (1 - dist / maxDistance) * 0.38;

            if (
              atoms[i].isDoubleBondNode &&
              atoms[j].isDoubleBondNode &&
              dist < maxDistance * 0.75
            ) {
              // Double Covalent Bond (two parallel lines)
              const nx = -dy / dist;
              const ny = dx / dist;
              const offset = 2.2;

              ctx.strokeStyle = `rgba(255, 122, 0, ${bondAlpha * 1.2})`;
              ctx.lineWidth = 0.9;

              // Line 1
              ctx.beginPath();
              ctx.moveTo(atoms[i].x + nx * offset, atoms[i].y + ny * offset);
              ctx.lineTo(atoms[j].x + nx * offset, atoms[j].y + ny * offset);
              ctx.stroke();

              // Line 2
              ctx.beginPath();
              ctx.moveTo(atoms[i].x - nx * offset, atoms[i].y - ny * offset);
              ctx.lineTo(atoms[j].x - nx * offset, atoms[j].y - ny * offset);
              ctx.stroke();
            } else {
              // Single Chemical Bond
              ctx.beginPath();
              ctx.moveTo(atoms[i].x, atoms[i].y);
              ctx.lineTo(atoms[j].x, atoms[j].y);
              ctx.strokeStyle = `rgba(255, 140, 30, ${bondAlpha})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
        }

        // Connect bonds to mouse when active
        if (mouse.active) {
          const mdx = atoms[i].x - mouse.x;
          const mdy = atoms[i].y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 180) {
            const mAlpha = (1 - mDist / 180) * 0.55;
            ctx.beginPath();
            ctx.moveTo(atoms[i].x, atoms[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 122, 0, ${mAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 3. Draw Atoms (Nodes with labels)
      for (let i = 0; i < len; i++) {
        const atom = atoms[i];

        // Movement
        atom.x += atom.vx;
        atom.y += atom.vy;

        // Bounce from edges
        if (atom.x < 0 || atom.x > width) atom.vx *= -1;
        if (atom.y < 0 || atom.y > height) atom.vy *= -1;

        // Mouse gentle repel
        if (mouse.active) {
          const mdx = atom.x - mouse.x;
          const mdy = atom.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 120 && mDist > 0) {
            const force = (120 - mDist) / 120;
            atom.x += (mdx / mDist) * force * 1.2;
            atom.y += (mdy / mDist) * force * 1.2;
          }
        }

        // Draw atom nucleus
        ctx.beginPath();
        ctx.arc(atom.x, atom.y, atom.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${atom.alpha * 1.4})`;
        ctx.fill();

        // Atom outer halo
        ctx.beginPath();
        ctx.arc(atom.x, atom.y, atom.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 122, 0, ${atom.alpha * 0.35})`;
        ctx.fill();

        // Chemical Label (NH2, OH, CH3, etc.)
        if (atom.label) {
          ctx.font = "600 10px 'Geist Mono', monospace";
          ctx.fillStyle = `rgba(255, 255, 255, ${atom.alpha * 1.5})`;
          ctx.fillText(atom.label, atom.x + atom.size + 4, atom.y + 3);
        }
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [quantity, maxDistance, color, secondaryColor]);

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
