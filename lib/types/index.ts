// Tipos para el sistema de análisis web

export type OpportunityType = 
  | "performance" 
  | "ux" 
  | "seo" 
  | "accessibility" 
  | "conversion"

export type Priority = "high" | "medium" | "low"
export type Impact = "high" | "medium" | "low"
export type Effort = "high" | "medium" | "low"

export interface WebPageData {
  url: string
  title: string
  structure: {
    sections: Section[]
    navigation: NavigationItem[]
    forms: Form[]
  }
  metrics: {
    performance: PerformanceMetrics
    interactions: InteractionMetrics
    seo: SEOMetrics
    accessibility: AccessibilityMetrics
  }
}

export interface Section {
  id: string
  name: string
  type: "hero" | "features" | "testimonials" | "cta" | "footer" | "other"
  elements: Element[]
  metrics: {
    viewTime: number // segundos
    bounceRate: number // porcentaje
    scrollDepth: number // porcentaje
    clicks: number
  }
}

export interface Element {
  id: string
  type: "heading" | "paragraph" | "text" | "image" | "button" | "link" | "form" | "gallery" | "carousel" | "list" | "other"
  content?: string
  attributes?: Record<string, string>
  metrics: {
    clicks: number
    impressions: number
    ctr: number // click-through rate
  }
}

export interface NavigationItem {
  label: string
  href: string
  clicks: number
}

export interface Form {
  id: string
  fields: FormField[]
  submissions: number
  abandonments: number
  completionRate: number
}

export interface FormField {
  name: string
  type: string
  required: boolean
  errors: number
}

export interface PerformanceMetrics {
  lcp: number // Largest Contentful Paint (ms)
  fid: number // First Input Delay (ms)
  cls: number // Cumulative Layout Shift
  loadTime: number // Tiempo de carga total (ms)
  resourceSize: number // Tamaño total de recursos (KB)
}

export interface InteractionMetrics {
  totalVisits: number
  bounceRate: number
  avgTimeOnPage: number // segundos
  scrollDepth: number // porcentaje promedio
  clicks: Record<string, number>
}

export interface SEOMetrics {
  hasMetaDescription: boolean
  hasMetaKeywords: boolean
  headingStructure: {
    h1: number
    h2: number
    h3: number
  }
  imagesWithoutAlt: number
  linksWithoutRel: number
}

export interface AccessibilityMetrics {
  contrastIssues: number
  missingAriaLabels: number
  keyboardNavigationIssues: number
  screenReaderIssues: number
}

export interface Opportunity {
  id: string
  type: OpportunityType
  priority: Priority
  impact: Impact
  effort: Effort
  title: string
  description: string
  section?: string
  element?: string
  currentState: string
  expectedImprovement: string
  // Campos específicos para el Agente 2 (Code Analyzer)
  route?: string // Ruta del archivo/página
  codeSection?: string // Sección del código afectada
  change?: string // Cambio específico recomendado
}

export interface Improvement {
  id: string
  opportunityId: string
  title: string
  description: string
  solution: string
  codeExample?: string
  expectedMetrics: {
    metric: string
    current: number | string
    expected: number | string
    improvement: string
  }[]
  technicalJustification: string
}

export interface SectionPrompt {
  section: string
  route: string
  elementId: string // ID del elemento que se modificará
  prompt: string
  changes: string[]
}

export interface GeneratedPrompt {
  id: string
  timestamp: string
  context: {
    projectType: string
    techStack: string[]
    currentCode?: string
  }
  improvements: Improvement[]
  prompt: string
  instructions: string[]
  sectionPrompts: SectionPrompt[] // Prompts por sección
}

export interface AnalysisResult {
  pageData: WebPageData
  opportunities: Opportunity[]
  improvements: Improvement[]
  generatedPrompt: GeneratedPrompt
  overallScore: {
    performance: number
    ux: number
    seo: number
    accessibility: number
    conversion: number
    overall: number
  }
}
