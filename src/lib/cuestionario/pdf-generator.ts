import { jsPDF } from "jspdf";
import { RecommendationResult, LeadData } from "./types";

export function generateDiagnosticPDF(result: RecommendationResult, lead?: LeadData): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;

  // Background color - Dark aesthetic
  doc.setFillColor(13, 13, 16);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Top Accent Bar (Brand Orange)
  doc.setFillColor(255, 122, 0);
  doc.rect(0, 0, pageWidth, 4, "F");

  // Header Banner
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("SiteLabs", margin, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(255, 122, 0);
  doc.text("INFORME DE DIAGNÓSTICO DIGITAL & COMERCIAL", margin, 24);

  // Meta details (Date & Client)
  doc.setFontSize(8);
  doc.setTextColor(160, 160, 170);
  const dateStr = new Date().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  doc.text(`Fecha: ${dateStr}`, pageWidth - margin, 18, { align: "right" });
  if (lead?.businessName || lead?.name) {
    doc.text(`Para: ${lead.businessName || lead.name}`, pageWidth - margin, 24, { align: "right" });
  }

  // Divider
  doc.setDrawColor(40, 40, 48);
  doc.setLineWidth(0.4);
  doc.line(margin, 28, pageWidth - margin, 28);

  let currentY = 36;

  // 1. EXECUTIVE DIAGNOSIS BOX
  doc.setFillColor(20, 20, 26);
  doc.roundedRect(margin, currentY, contentWidth, 34, 3, 3, "F");
  doc.setDrawColor(255, 122, 0);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, currentY, contentWidth, 34, 3, 3, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 122, 0);
  doc.text("RESUMEN DEL DIAGNÓSTICO ESTRATÉGICO", margin + 5, currentY + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(220, 220, 230);
  const diagText = `${result.diagnosisSummary.clientSituation} ${result.diagnosisSummary.coreBottleneck}`;
  const splitDiag = doc.splitTextToSize(diagText, contentWidth - 10);
  doc.text(splitDiag, margin + 5, currentY + 14);

  currentY += 40;

  // 2. PRIMARY RECOMMENDATION SECTION
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(255, 122, 0);
  doc.text("1. SOLUCIÓN PRINCIPAL RECOMENDADA", margin, currentY);

  currentY += 5;

  result.primaryServices.forEach((service) => {
    // Primary card box
    doc.setFillColor(24, 24, 32);
    doc.roundedRect(margin, currentY, contentWidth, 48, 3, 3, "F");
    doc.setDrawColor(255, 122, 0);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, currentY, contentWidth, 48, 3, 3, "S");

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text(service.title, margin + 6, currentY + 9);

    // Pillar badge
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 122, 0);
    doc.text(`[ ${service.pillarBadge} ]`, pageWidth - margin - 6, currentY + 9, {
      align: "right",
    });

    // Description
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(180, 180, 195);
    const splitDesc = doc.splitTextToSize(service.fullDescription, contentWidth - 12);
    doc.text(splitDesc.slice(0, 3), margin + 6, currentY + 16);

    // Key features
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text("Entregables Clave Incluidos:", margin + 6, currentY + 31);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(200, 200, 215);

    const feat1 = `• ${service.features[0] || ""}`;
    const feat2 = `• ${service.features[1] || ""}`;
    const feat3 = `• ${service.features[2] || ""}`;
    doc.text(feat1, margin + 6, currentY + 37);
    doc.text(feat2, margin + 6, currentY + 42);
    doc.text(feat3, margin + 95, currentY + 37);

    currentY += 53;
  });

  // 3. COMPLEMENTARY SERVICES
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(255, 122, 0);
  doc.text("2. SERVICIOS COMPLEMENTARIOS ESTRATÉGICOS", margin, currentY);

  currentY += 5;

  result.complementaryServices.slice(0, 3).forEach((comp, idx) => {
    doc.setFillColor(20, 20, 26);
    doc.roundedRect(margin, currentY, contentWidth, 20, 2, 2, "F");
    doc.setDrawColor(45, 45, 55);
    doc.roundedRect(margin, currentY, contentWidth, 20, 2, 2, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(`${idx + 1}. ${comp.title}`, margin + 5, currentY + 7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 122, 0);
    doc.text(comp.pillarBadge, pageWidth - margin - 5, currentY + 7, {
      align: "right",
    });

    doc.setTextColor(160, 160, 175);
    const compDesc = doc.splitTextToSize(comp.shortDescription, contentWidth - 10);
    doc.text(compDesc.slice(0, 2), margin + 5, currentY + 14);

    currentY += 23;
  });

  // 4. ACTION ROADMAP
  currentY += 2;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(255, 122, 0);
  doc.text("3. PLAN DE ACCIÓN SUGERIDO", margin, currentY);

  currentY += 5;

  result.diagnosisSummary.roadmap.forEach((item) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.text(`Fase ${item.step}: ${item.title}`, margin, currentY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(170, 170, 185);
    const splitRoadmap = doc.splitTextToSize(item.description, contentWidth);
    doc.text(splitRoadmap[0] || "", margin, currentY + 4);

    currentY += 10;
  });

  // FOOTER & CALL TO ACTION
  const footerY = pageHeight - 16;
  doc.setDrawColor(40, 40, 48);
  doc.setLineWidth(0.3);
  doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(255, 122, 0);
  doc.text("SiteLabs · Laboratorio de Productos Digitales", margin, footerY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(160, 160, 170);
  doc.text(
    "WhatsApp: +52 221 282 9599  |  contacto@sitelabs.com.mx  |  sitelabs.com.mx",
    pageWidth - margin,
    footerY,
    {
      align: "right",
    },
  );

  // Trigger Save
  const safeBusiness = (lead?.businessName || lead?.name || "Diagnostico")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_");
  doc.save(`SiteLabs_Diagnostico_${safeBusiness}.pdf`);
}
