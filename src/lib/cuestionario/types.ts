export type ServiceId =
  | "web"
  | "branding"
  | "grafico"
  | "menu-qr"
  | "seo"
  | "maps-nfc"
  | "ads"
  | "marketplaces"
  | "audiovisual"
  | "pagos"
  | "whatsapp"
  | "ia-automatizacion";

export interface ServiceDefinition {
  id: ServiceId;
  title: string;
  pillar: string;
  pillarBadge: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  keyBenefits: string[];
  diagnosticRole: string; // Explicación comercial de qué rol cumple
  colorAccent?: string;
  iconName: string;
}

export type QuestionType = "single" | "multiple";

export interface QuestionOption {
  id: string;
  label: string;
  sublabel?: string;
  iconName?: string;
  scores: Partial<Record<ServiceId, number>>;
  exclusive?: boolean; // if selected, unselects other options in multi-select (e.g. 'Ninguna por ahora', 'No estoy seguro')
}

export interface QuestionDefinition {
  id: string;
  stepNumber: number;
  badge: string;
  title: string;
  subtitle?: string;
  type: QuestionType;
  helperText?: string;
  options: QuestionOption[];
}

export type QuestionnaireAnswers = Record<string, string | string[]>;

export interface RecommendationResult {
  primaryServices: ServiceDefinition[];
  complementaryServices: ServiceDefinition[];
  allScores: { service: ServiceDefinition; score: number }[];
  diagnosisSummary: {
    clientSituation: string;
    coreBottleneck: string;
    whyPrimary: string;
    whyComplementary: string;
    roadmap: {
      step: number;
      title: string;
      description: string;
    }[];
  };
  submittedLead?: LeadData;
}

export interface LeadData {
  name: string;
  businessName: string;
  whatsapp: string;
  email?: string;
}
