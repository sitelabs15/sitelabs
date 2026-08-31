import { QuestionnaireAnswers, RecommendationResult, ServiceDefinition, ServiceId } from "./types";
import { SERVICES_CATALOG, ALL_SERVICES_LIST } from "./services-data";
import { QUESTIONNAIRE_STEPS } from "./questions-data";

export function calculateDiagnosticResult(answers: QuestionnaireAnswers): RecommendationResult {
  // 1. Initialize base score map for all 12 services
  const scoreMap: Record<ServiceId, number> = {
    web: 0,
    branding: 0,
    grafico: 0,
    "menu-qr": 0,
    seo: 0,
    "maps-nfc": 0,
    ads: 0,
    marketplaces: 0,
    audiovisual: 0,
    pagos: 0,
    whatsapp: 0,
    "ia-automatizacion": 0,
  };

  // 2. Iterate through all questions and compute raw scores
  QUESTIONNAIRE_STEPS.forEach((q) => {
    const rawVal = answers[q.id];
    if (!rawVal) return;

    const selectedOptionIds = Array.isArray(rawVal) ? rawVal : [rawVal];

    selectedOptionIds.forEach((optId) => {
      const option = q.options.find((o) => o.id === optId);
      if (!option || !option.scores) return;

      Object.entries(option.scores).forEach(([serviceId, points]) => {
        if (serviceId in scoreMap) {
          scoreMap[serviceId as ServiceId] += points || 0;
        }
      });
    });
  });

  // 3. Apply contextual industry rules & strategic multipliers
  const tipoNegocio = answers["tipo_negocio"] as string | undefined;
  const tipoOferta = answers["tipo_oferta"] as string | undefined;
  const objetivo = answers["objetivo_principal"] as string | undefined;
  const problema = answers["principal_problema"] as string | undefined;
  const prioridad = answers["prioridad_inmediata"] as string | undefined;

  // Rule: Restaurant / Food business
  if (tipoNegocio === "restaurante" || tipoOferta === "comida_bebidas") {
    scoreMap["menu-qr"] += 8;
    scoreMap["maps-nfc"] += 6;
    scoreMap["whatsapp"] += 4;
  }

  // Rule: Online store / E-commerce
  if (
    tipoNegocio === "tienda_online" ||
    objetivo === "vender_online" ||
    prioridad === "prio_vender_online"
  ) {
    scoreMap["web"] += 6;
    scoreMap["marketplaces"] += 5;
    scoreMap["pagos"] += 5;
    scoreMap["ads"] += 4;
  }

  // Rule: Local store with physical location
  if (tipoNegocio === "tienda_fisica" || (answers["metodo_ventas"] as string) === "local_fisico") {
    scoreMap["maps-nfc"] += 7;
    scoreMap["grafico"] += 5;
  }

  // Rule: Automation focus
  if (
    objetivo === "automatizar_procesos" ||
    prioridad === "prio_automatizar_negocio" ||
    problema === "demasiadas_tareas_manuales"
  ) {
    scoreMap["ia-automatizacion"] += 8;
    scoreMap["whatsapp"] += 5;
  }

  // Rule: Professional services / B2B
  if (tipoNegocio === "servicios_profesionales" || tipoNegocio === "empresa_corporativo") {
    scoreMap["web"] += 5;
    scoreMap["seo"] += 5;
    scoreMap["branding"] += 4;
  }

  // Rule: High need of visual content
  if (
    answers["contenido_visual"] === "sin_fotos_profesionales" ||
    answers["contenido_visual"] === "necesito_videos" ||
    answers["contenido_visual"] === "necesito_renders_3d" ||
    answers["contenido_visual"] === "necesito_todo_visual"
  ) {
    scoreMap["audiovisual"] += 6;
  }

  // 4. Sort services by aggregated score descending
  const sortedEntries = (Object.keys(scoreMap) as ServiceId[])
    .map((id) => ({
      service: SERVICES_CATALOG[id],
      score: scoreMap[id],
    }))
    .sort((a, b) => b.score - a.score);

  // 5. Select primary service(s)
  const topService = sortedEntries[0].service;
  const secondService = sortedEntries[1]?.service;

  const primaryServices: ServiceDefinition[] = [topService];

  // If the 2nd service is within 2 points or 90% score of the top, and both form a natural duo (e.g. Web + Branding or SEO + Maps)
  const scoreDiff = sortedEntries[0].score - (sortedEntries[1]?.score || 0);
  if (scoreDiff <= 2 && sortedEntries[1]?.score >= 18) {
    primaryServices.push(secondService);
  }

  // 6. Select 1 to 3 complementary services
  const primaryIds = new Set(primaryServices.map((s) => s.id));
  const remainingServices = sortedEntries.filter((item) => !primaryIds.has(item.service.id));

  // Pick top 2 or 3 distinct complementary services
  const complementaryServices = remainingServices.slice(0, 3).map((item) => item.service);

  // 7. Generate contextual customized narrative explanation
  const diagnosisSummary = generateDiagnosticNarrative({
    answers,
    primaryServices,
    complementaryServices,
    topScores: sortedEntries,
  });

  return {
    primaryServices,
    complementaryServices,
    allScores: sortedEntries,
    diagnosisSummary,
  };
}

interface NarrativeContext {
  answers: QuestionnaireAnswers;
  primaryServices: ServiceDefinition[];
  complementaryServices: ServiceDefinition[];
  topScores: { service: ServiceDefinition; score: number }[];
}

function generateDiagnosticNarrative(ctx: NarrativeContext) {
  const { answers, primaryServices, complementaryServices } = ctx;
  const tipoNegocio = answers["tipo_negocio"] as string;
  const objetivo = answers["objetivo_principal"] as string;
  const problema = answers["principal_problema"] as string;
  const prioridad = answers["prioridad_inmediata"] as string;

  // Build client situation text
  let clientSituation =
    "Por lo que nos compartiste en tu diagnóstico, detectamos que tu negocio se encuentra en una etapa clave de consolidación y crecimiento comercial.";

  if (tipoNegocio === "restaurante") {
    clientSituation =
      "Tu modelo gastronómico requiere agilidad en el servicio, excelente presentación de platillos y atracción activa de clientes locales que buscan dónde comer.";
  } else if (tipoNegocio === "tienda_online" || objetivo === "vender_online") {
    clientSituation =
      "Tu principal oportunidad radica en contar con una infraestructura de ventas digital robusta, segura y con tráfico calificado listo para comprar.";
  } else if (tipoNegocio === "servicios_profesionales" || tipoNegocio === "empresa_corporativo") {
    clientSituation =
      "Para tu empresa, la credibilidad institucional y la captación de prospectos con alto poder de decisión son los dos pilares indispensables.";
  } else if (tipoNegocio === "tienda_fisica") {
    clientSituation =
      "Para tu local físico, el factor determinante es atraer a los clientes que están a pocas cuadras de tu negocio y fidelizarlos con una experiencia impecable.";
  }

  // Build core bottleneck text
  let coreBottleneck =
    "Actualmente tu mayor reto es transformar el interés de las personas en cierres de venta predecibles y constantes.";
  if (problema === "no_clientes" || objetivo === "conseguir_clientes") {
    coreBottleneck =
      "Tu principal cuello de botella es la falta de un flujo predecible y automatizado de nuevos clientes calificados.";
  } else if (problema === "no_aparezco_google" || objetivo === "aparecer_google") {
    coreBottleneck =
      "Tu negocio está perdiendo clientes valiosos que buscan tus servicios en Google frente a competidores con mayor presencia en motores de búsqueda.";
  } else if (problema === "marca_poco_profesional" || objetivo === "imagen_profesional") {
    coreBottleneck =
      "La percepción visual actual de tu marca no refleja el verdadero valor y calidad de tus soluciones, lo que dificulta cobrar precios premium.";
  } else if (problema === "demasiadas_tareas_manuales" || objetivo === "automatizar_procesos") {
    coreBottleneck =
      "Estás invirtiendo valiosas horas en tareas manuales y repetitivas que un sistema automatizado con Inteligencia Artificial podría resolver en segundos.";
  } else if (problema === "pierdo_whatsapp" || objetivo === "vender_whatsapp") {
    coreBottleneck =
      "Se están enfriando prospectos por falta de respuestas inmediatas y un embudo estructurado de cierre en WhatsApp.";
  }

  // Build Why Primary text
  const primaryNames = primaryServices.map((s) => s.title).join(" y ");
  const whyPrimary = `Por eso, nuestra recomendación estratégica principal es iniciar con ${primaryNames}. Esta solución resolverá de raíz tu principal cuello de botella al proporcionarte ${primaryServices[0].keyBenefits[0].toLowerCase()} y ${primaryServices[0].keyBenefits[1].toLowerCase()}.`;

  // Build Why Complementary text
  const compNames = complementaryServices.map((s) => s.title).join(", ");
  const whyComplementary = `Para acelerar tus resultados sin duplicar esfuerzos, te recomendamos complementar tu estrategia con: ${compNames}. Esta combinación crea una sinergia integral que no solo atrae prospectos, sino que optimiza cada paso hasta el cierre comercial.`;

  // Build 3-Step Action Roadmap
  const roadmap = [
    {
      step: 1,
      title: `Fase 1: Implementar ${primaryServices[0].title}`,
      description: `Establecer los cimientos sólidos con ${primaryServices[0].features[0]} y ${primaryServices[0].features[1]}, garantizando una plataforma optimizada.`,
    },
    {
      step: 2,
      title: `Fase 2: Integrar ${complementaryServices[0]?.title || "Estrategia de Cierre"}`,
      description: complementaryServices[0]
        ? `Activar ${complementaryServices[0].features[0]} para conectar la atracción con la conversión inmediata.`
        : "Vincular canales de contacto directo para agilizar la interacción y presupuestos.",
    },
    {
      step: 3,
      title: "Fase 3: Medición, Optimización y Escalamiento Continuo",
      description:
        "Monitorear métricas comerciales clave, afinar la tasa de conversión y escalar los canales que mayor retorno generen.",
    },
  ];

  return {
    clientSituation,
    coreBottleneck,
    whyPrimary,
    whyComplementary,
    roadmap,
  };
}
