import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Download,
  Mail,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Zap,
  Layers,
  Send,
  User,
  Building,
  Phone,
  Clock,
  ChevronRight,
} from "lucide-react";
import { RecommendationResult, LeadData } from "@/lib/cuestionario/types";
import { DynamicIcon } from "./icon-helper";
import { generateDiagnosticPDF } from "@/lib/cuestionario/pdf-generator";
import { cn } from "@/lib/utils";

interface DiagnosticResultProps {
  result: RecommendationResult;
  onRestart: () => void;
}

export function DiagnosticResult({ result, onRestart }: DiagnosticResultProps) {
  const [analyzing, setAnalyzing] = useState(true);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [lead, setLead] = useState<LeadData>({
    name: "",
    businessName: "",
    whatsapp: "",
    email: "",
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  // Analysis scanner phases
  const scannerPhases = [
    "Analizando el perfil y situación de tu empresa...",
    "Calculando relevancia estratégica entre 12 servicios digitales...",
    "Generando informe y sinergias comerciales a la medida...",
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setAnalysisStep(1), 600);
    const timer2 = setTimeout(() => setAnalysisStep(2), 1200);
    const timer3 = setTimeout(() => {
      setAnalyzing(false);
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#ff7a00", "#ff9e40", "#ffffff", "#8A3FFC"],
        });
      } catch {
        // Safe fallback
      }
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.name || !lead.whatsapp) return;
    setLeadSubmitted(true);
  };

  const handleDownloadPDF = () => {
    setDownloadingPdf(true);
    try {
      generateDiagnosticPDF(result, leadSubmitted ? lead : undefined);
    } catch (err) {
      console.error("Error generating PDF:", err);
    } finally {
      setTimeout(() => setDownloadingPdf(false), 500);
    }
  };

  // Build WhatsApp prefilled message
  const mainServiceName = result.primaryServices.map((s) => s.title).join(" + ");
  const compNames = result.complementaryServices.map((s) => s.title).join(", ");
  const leadBusiness = lead.businessName ? ` para mi negocio "${lead.businessName}"` : "";

  const whatsappMessage = encodeURIComponent(
    `Hola SiteLabs, acabo de realizar el Diagnóstico Comercial en su web${leadBusiness}.\n\n` +
      `📌 *Solución Principal recomendada:* ${mainServiceName}\n` +
      `✨ *Complementarios:* ${compNames}\n\n` +
      `Me gustaría hablar con un especialista para revisar mi caso y poner en marcha mi proyecto.`,
  );

  const whatsappUrl = `https://wa.me/522212829599?text=${whatsappMessage}`;

  // Build Email prefilled link
  const emailSubject = encodeURIComponent(`Diagnóstico Comercial SiteLabs: ${mainServiceName}`);
  const emailBody = encodeURIComponent(
    `Hola,\n\nTe comparto el resultado de mi diagnóstico digital en SiteLabs:\n\n` +
      `Solución Principal: ${mainServiceName}\n` +
      `Servicios complementarios: ${compNames}\n\n` +
      `Diagnóstico: ${result.diagnosisSummary.clientSituation}\n` +
      `Razón estratégica: ${result.diagnosisSummary.whyPrimary}\n\n` +
      `Generado en SiteLabs (sitelabs.com.mx/cuestionario)`,
  );
  const mailtoUrl = `mailto:?subject=${emailSubject}&body=${emailBody}`;

  if (analyzing) {
    return (
      <div className="mx-auto flex min-h-[480px] w-full max-w-xl flex-col items-center justify-center text-center px-4">
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="h-16 w-16 rounded-2xl border border-primary/60 bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="h-8 w-8" />
          </motion.div>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Calculando tu diagnóstico digital...
        </h3>

        <div className="mt-4 h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={analysisStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-sm text-primary font-medium"
            >
              {scannerPhases[analysisStep]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-surface border border-border">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "15%" }}
            animate={{ width: "95%" }}
            transition={{ duration: 1.7, ease: "easeInOut" }}
          />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto w-full max-w-4xl space-y-10"
    >
      {/* Top Banner / Consultation Header */}
      <div className="rounded-3xl border border-border/80 bg-card/80 p-6 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 h-48 w-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-primary font-bold">
                Diagnóstico Comercial SiteLabs
              </span>
              <p className="text-xs text-muted-foreground">
                Hemos analizado tus 10 respuestas estratégicas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={downloadingPdf}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition-all duration-250 hover:bg-primary/20 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloadingPdf ? "Generando..." : "Descargar PDF"}</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
              title="Reiniciar cuestionario"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Hero Section: Primary Recommendation */}
        <div className="mt-8">
          <span className="inline-block rounded-full bg-primary/15 border border-primary/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-3">
            La solución ideal para tu negocio es:
          </span>

          {result.primaryServices.map((primary) => (
            <div
              key={primary.id}
              className="mt-3 rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/[0.12] via-surface/80 to-card p-6 sm:p-8 shadow-xl shadow-primary/5 relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                    <DynamicIcon name={primary.iconName} className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                      {primary.pillarBadge}
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mt-0.5">
                      {primary.title}
                    </h1>
                    <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {primary.fullDescription}
                    </p>
                  </div>
                </div>
              </div>

              {/* Deliverables Grid */}
              <div className="mt-6 border-t border-border/50 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>Entregables clave incluidos en esta solución:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {primary.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 rounded-xl border border-border/50 bg-surface/60 px-3.5 py-2 text-xs sm:text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complementary Services */}
        {result.complementaryServices.length > 0 && (
          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4 flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>También podría ayudarte como complemento estratégico:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {result.complementaryServices.map((comp, idx) => (
                <div
                  key={comp.id}
                  className="rounded-2xl border border-border/80 bg-surface/80 p-5 backdrop-blur-md hover:border-primary/40 transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary">0{idx + 1}</span>
                    <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      {comp.pillarBadge}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary">
                      <DynamicIcon name={comp.iconName} className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="text-sm font-bold text-foreground leading-snug">{comp.title}</h4>
                  </div>

                  <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {comp.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* WHY SECTION: Strategic Consultant Explanation */}
      <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-10 backdrop-blur-md space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Análisis de Diagnóstico
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-foreground">
            ¿Por qué te recomendamos esta solución?
          </h2>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
          <div className="rounded-2xl border border-border/60 bg-surface/50 p-4.5">
            <p className="font-medium text-foreground">{result.diagnosisSummary.clientSituation}</p>
            <p className="mt-2 text-foreground/80">{result.diagnosisSummary.coreBottleneck}</p>
          </div>

          <p>{result.diagnosisSummary.whyPrimary}</p>
          <p>{result.diagnosisSummary.whyComplementary}</p>
        </div>

        {/* 3-Step Action Roadmap */}
        <div className="mt-8 border-t border-border/60 pt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
            Plan de acción sugerido en 3 fases:
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.diagnosisSummary.roadmap.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border/60 bg-surface/40 p-4.5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                    {item.step}
                  </span>
                  <h5 className="text-xs font-bold text-foreground leading-tight">{item.title}</h5>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LEAD CAPTURE & CONSULTATION FORM */}
      <div className="rounded-3xl border border-primary/40 bg-gradient-to-b from-card to-surface p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Siguiente Paso
          </span>
          <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-foreground">
            ¿Quieres que revisemos tu caso sin costo?
          </h3>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Déjanos tus datos para enviarte una cotización detallada con tiempos de entrega y
            agendar una llamada con nuestro director técnico.
          </p>
        </div>

        {!leadSubmitted ? (
          <form onSubmit={handleLeadSubmit} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground/90 mb-1.5">
                Tu Nombre Completo *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  required
                  placeholder="Ej. Carlos Mendoza"
                  value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-10 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/90 mb-1.5">
                Nombre de tu Empresa / Negocio
              </label>
              <div className="relative">
                <Building className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Ej. Clínica Dental / Marca X"
                  value={lead.businessName}
                  onChange={(e) => setLead({ ...lead, businessName: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-10 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/90 mb-1.5">
                Número de WhatsApp (con lada) *
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="tel"
                  required
                  placeholder="Ej. +52 221 282 9599"
                  value={lead.whatsapp}
                  onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-10 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/90 mb-1.5">
                Correo Electrónico (Opcional)
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="carlos@empresa.com"
                  value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-10 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2 mt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-250 hover:bg-primary-hover hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <span>Quiero recibir mi recomendación y cotización</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 rounded-2xl border border-primary/40 bg-primary/10 p-6 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-3 shadow-md shadow-primary/30">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-foreground">
              ¡Listo! Hemos registrado tu información.
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Uno de nuestros directores de proyecto revisará tu caso en breve.
            </p>
          </motion.div>
        )}
      </div>

      {/* FINAL ACTION BUTTONS & CTAS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/80 pt-6">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Primary CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-250 hover:bg-primary-hover hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Quiero mejorar mi negocio</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          {/* Secondary CTA: WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-[#22c55e]/50 bg-[#22c55e]/10 px-5 py-3.5 text-sm font-semibold text-[#22c55e] transition-all duration-250 hover:bg-[#22c55e]/20"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Hablar con un especialista</span>
          </a>
        </div>

        {/* Share / PDF Quick actions */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-primary" />
            <span>Guardar PDF</span>
          </button>

          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <Mail className="h-3.5 w-3.5 text-primary" />
            <span>Enviar por correo</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
