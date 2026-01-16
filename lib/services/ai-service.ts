// Servicio para interactuar con OpenAI - Sistema de múltiples agentes en cadena
import OpenAI from "openai"
import type { WebPageData, Opportunity, Improvement, GeneratedPrompt } from "@/lib/types"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// ============================================================================
// AGENTE 1: Analizador de Datos
// Analiza la información de métricas y estructura de la página
// ============================================================================
export async function agent1_AnalyzeData(data: WebPageData, overallScore: number): Promise<Opportunity[]> {
  const prompt = createDataAnalysisPrompt(data, overallScore)
  
  console.log("🤖 AGENTE 1: Iniciando análisis de datos...")
  console.log("📊 Datos recibidos:", {
    url: data.url,
    title: data.title,
    sections: data.structure.sections.length,
    metrics: {
      performance: data.metrics.performance,
      interactions: data.metrics.interactions,
      seo: data.metrics.seo,
      accessibility: data.metrics.accessibility
    }
  })
  
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Eres un experto analista de datos web. Tu trabajo es analizar métricas, interacciones y estructura de páginas web para identificar áreas de oportunidad basándote SOLO en los datos proporcionados. No analizas código, solo datos."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error("No response from Agent 1")
    }

    const parsed = JSON.parse(response)
    const opportunities = parsed.opportunities as Opportunity[]
    
    console.log("✅ AGENTE 1: Análisis completado")
    console.log(`📋 Oportunidades identificadas: ${opportunities.length}`)
    opportunities.forEach((opp, idx) => {
      console.log(`  ${idx + 1}. [${opp.type}] ${opp.title} (Prioridad: ${opp.priority})`)
    })
    
    return opportunities
  } catch (error) {
    console.error("❌ Error in Agent 1 (Data Analyzer):", error)
    throw error
  }
}

// ============================================================================
// AGENTE 2: Analizador de Código
// Analiza el código basándose en las recomendaciones del Agente 1
// ============================================================================
export async function agent2_AnalyzeCode(
  opportunities: Opportunity[],
  codeContext: string,
  overallScore: number
): Promise<Opportunity[]> {
  const prompt = createCodeAnalysisPrompt(opportunities, codeContext, overallScore)
  
  console.log("🤖 AGENTE 2: Iniciando análisis de código...")
  console.log("📝 Código a analizar:", {
    length: codeContext.length,
    lines: codeContext.split('\n').length
  })
  console.log("📋 Recomendaciones del Agente 1 recibidas:", opportunities.length)
  
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Eres un experto desarrollador y code reviewer. Tu trabajo es analizar código fuente (Next.js, TypeScript, React) y encontrar problemas técnicos, anti-patterns, y oportunidades de mejora basándote en las recomendaciones del analista de datos. Analizas el código y generas oportunidades adicionales. DEBES incluir: ruta (route), sección del código (codeSection), y cambio específico (change) para cada oportunidad."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error("No response from Agent 2")
    }

    const parsed = JSON.parse(response)
    const opportunities = parsed.opportunities as Opportunity[]
    
    console.log("✅ AGENTE 2: Análisis de código completado")
    console.log(`📋 Oportunidades identificadas en código: ${opportunities.length}`)
    opportunities.forEach((opp, idx) => {
      console.log(`  ${idx + 1}. [${opp.type}] ${opp.title}`)
      console.log(`     📍 Ruta: ${opp.route || "N/A"}`)
      console.log(`     📄 Sección: ${opp.codeSection || "N/A"}`)
      console.log(`     🔧 Cambio: ${opp.change || "N/A"}`)
    })
    
    return opportunities
  } catch (error) {
    console.error("❌ Error in Agent 2 (Code Analyzer):", error)
    throw error
  }
}

// ============================================================================
// AGENTE 3: Generador de Mejoras
// Combina recomendaciones de ambos agentes y genera mejoras específicas
// ============================================================================
export async function agent3_GenerateImprovements(
  dataOpportunities: Opportunity[],
  codeOpportunities: Opportunity[],
  pageData: WebPageData,
  codeContext: string
): Promise<Improvement[]> {
  const prompt = createImprovementsPrompt(dataOpportunities, codeOpportunities, pageData, codeContext)
  
  console.log("🤖 AGENTE 3: Iniciando generación de mejoras...")
  console.log("📊 Oportunidades de datos:", dataOpportunities.length)
  console.log("💻 Oportunidades de código:", codeOpportunities.length)
  
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Eres un arquitecto de software experto. Tu trabajo es combinar las recomendaciones del analista de datos y del code reviewer, y generar mejoras específicas, accionables y priorizadas con ejemplos de código cuando sea necesario."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error("No response from Agent 3")
    }

    const parsed = JSON.parse(response)
    const improvements = parsed.improvements as Improvement[]
    
    console.log("✅ AGENTE 3: Mejoras generadas")
    console.log(`📋 Total de mejoras: ${improvements.length}`)
    improvements.forEach((imp, idx) => {
      console.log(`  ${idx + 1}. ${imp.title}`)
      console.log(`     Solución: ${imp.solution.substring(0, 100)}...`)
    })
    
    return improvements
  } catch (error) {
    console.error("❌ Error in Agent 3 (Improvement Generator):", error)
    throw error
  }
}

// ============================================================================
// AGENTE 4: Generador de Prompt Final
// Crea el prompt final para implementación
// ============================================================================
export async function agent4_GenerateFinalPrompt(
  improvements: Improvement[],
  pageData: WebPageData,
  codeContext: string,
  opportunities: Opportunity[]
): Promise<GeneratedPrompt> {
  const prompt = createFinalPromptTemplate(improvements, pageData, codeContext, opportunities)
  
  console.log("🤖 AGENTE 4: Iniciando generación de prompt final...")
  console.log("📋 Mejoras a incluir:", improvements.length)
  
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Eres un experto en crear prompts detallados y técnicos para implementación de código. Tu trabajo es crear un prompt completo, estructurado y claro que otra IA pueda usar para implementar todas las mejoras propuestas."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.5,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error("No response from Agent 4")
    }

    const parsed = JSON.parse(response)
    const generatedPrompt = parsed as GeneratedPrompt
    
    console.log("✅ AGENTE 4: Prompt final generado")
    console.log(`📝 Longitud del prompt: ${generatedPrompt.prompt.length} caracteres`)
    console.log(`📋 Instrucciones: ${generatedPrompt.instructions.length}`)
    console.log("🎉 Proceso completo finalizado!")
    
    return generatedPrompt
  } catch (error) {
    console.error("❌ Error in Agent 4 (Prompt Generator):", error)
    throw error
  }
}

// ============================================================================
// PROMPTS
// ============================================================================

function createDataAnalysisPrompt(data: WebPageData, overallScore: number): string {
  // Calcular número de recomendaciones según la calificación
  // A menor calificación, más recomendaciones
  let minRecommendations = 3
  let maxRecommendations = 8
  
  if (overallScore < 30) {
    // Web muy mala: 12-15 recomendaciones
    minRecommendations = 12
    maxRecommendations = 15
  } else if (overallScore < 50) {
    // Web mala: 8-12 recomendaciones
    minRecommendations = 8
    maxRecommendations = 12
  } else if (overallScore < 70) {
    // Web decente: 5-8 recomendaciones
    minRecommendations = 5
    maxRecommendations = 8
  } else if (overallScore < 90) {
    // Web buena: 3-5 recomendaciones
    minRecommendations = 3
    maxRecommendations = 5
  } else {
    // Web excelente: 1-3 recomendaciones
    minRecommendations = 1
    maxRecommendations = 3
  }

  return `
Como AGENTE 1 (Analizador de Datos), analiza SOLO los datos proporcionados y identifica áreas de oportunidad.

CALIFICACIÓN GENERAL DE LA WEB: ${overallScore}/100
${overallScore < 50 ? "⚠️ La web tiene problemas significativos. Se requieren múltiples mejoras." : overallScore < 70 ? "⚠️ La web tiene áreas de mejora." : "✅ La web está en buen estado, pero hay optimizaciones menores."}

DATOS DE LA PÁGINA:
- URL: ${data.url}
- Título: ${data.title}

MÉTRICAS DE PERFORMANCE:
- LCP: ${data.metrics.performance.lcp}ms (objetivo: <2500ms)
- FID: ${data.metrics.performance.fid}ms (objetivo: <100ms)
- CLS: ${data.metrics.performance.cls} (objetivo: <0.1)
- Tiempo de carga: ${data.metrics.performance.loadTime}ms
- Tamaño de recursos: ${data.metrics.performance.resourceSize}KB

MÉTRICAS DE INTERACCIÓN:
- Visitas totales: ${data.metrics.interactions.totalVisits}
- Tasa de rebote: ${data.metrics.interactions.bounceRate}%
- Tiempo promedio en página: ${data.metrics.interactions.avgTimeOnPage}s
- Scroll depth promedio: ${data.metrics.interactions.scrollDepth}%

MÉTRICAS SEO:
- Meta description: ${data.metrics.seo.hasMetaDescription ? "Sí" : "No"}
- Estructura de headings: H1=${data.metrics.seo.headingStructure.h1}, H2=${data.metrics.seo.headingStructure.h2}, H3=${data.metrics.seo.headingStructure.h3}
- Imágenes sin alt: ${data.metrics.seo.imagesWithoutAlt}

MÉTRICAS DE ACCESIBILIDAD:
- Problemas de contraste: ${data.metrics.accessibility.contrastIssues}
- Etiquetas ARIA faltantes: ${data.metrics.accessibility.missingAriaLabels}
- Problemas de navegación por teclado: ${data.metrics.accessibility.keyboardNavigationIssues}

SECCIONES:
${data.structure.sections.map(section => `
- ${section.name}:
  * Tiempo de visualización: ${section.metrics.viewTime}s
  * Tasa de rebote: ${section.metrics.bounceRate}%
  * Scroll depth: ${section.metrics.scrollDepth}%
  * Clicks: ${section.metrics.clicks}
`).join("\n")}

FORMULARIOS:
${data.structure.forms.map(form => `
- Formulario ${form.id}:
  * Envíos: ${form.submissions}
  * Abandonos: ${form.abandonments}
  * Tasa de completitud: ${form.completionRate}%
`).join("\n")}

INSTRUCCIONES:
1. Analiza SOLO los datos proporcionados (no código)
2. Identifica entre ${minRecommendations} y ${maxRecommendations} áreas de oportunidad basándote en métricas
3. ${overallScore < 50 ? "Sé exhaustivo y encuentra TODOS los problemas posibles. No dejes pasar ningún detalle." : overallScore < 70 ? "Encuentra los problemas más importantes y algunas mejoras menores." : "Enfócate en optimizaciones y mejoras menores."}
4. Clasifica por tipo (performance, ux, seo, accessibility, conversion)
5. Asigna prioridad, impacto y esfuerzo
6. Proporciona descripción clara y detallada del problema

Responde en formato JSON:
{
  "opportunities": [
    {
      "id": "unique-id",
      "type": "performance|ux|seo|accessibility|conversion",
      "priority": "high|medium|low",
      "impact": "high|medium|low",
      "effort": "high|medium|low",
      "title": "Título descriptivo",
      "description": "Descripción detallada del problema basado en datos",
      "section": "nombre de sección (opcional)",
      "element": "id del elemento (opcional)",
      "currentState": "Estado actual del problema",
      "expectedImprovement": "Mejora esperada"
    }
  ]
}
`
}

function createCodeAnalysisPrompt(
  dataOpportunities: Opportunity[],
  codeContext: string,
  overallScore: number
): string {
  // Calcular número de recomendaciones según la calificación
  let minRecommendations = 2
  let maxRecommendations = 5
  
  if (overallScore < 30) {
    minRecommendations = 8
    maxRecommendations = 12
  } else if (overallScore < 50) {
    minRecommendations = 5
    maxRecommendations = 8
  } else if (overallScore < 70) {
    minRecommendations = 3
    maxRecommendations = 5
  } else if (overallScore < 90) {
    minRecommendations = 2
    maxRecommendations = 3
  } else {
    minRecommendations = 1
    maxRecommendations = 2
  }

  return `
Como AGENTE 2 (Analizador de Código), analiza el código proporcionado basándote en las recomendaciones del Agente 1.

CALIFICACIÓN GENERAL DE LA WEB: ${overallScore}/100
${overallScore < 50 ? "⚠️ El código necesita revisión exhaustiva. Encuentra TODOS los problemas técnicos." : overallScore < 70 ? "⚠️ Revisa el código en detalle y encuentra problemas técnicos importantes." : "✅ El código está bien, pero busca optimizaciones y mejores prácticas."}

RECOMENDACIONES DEL AGENTE 1 (Analizador de Datos):
${dataOpportunities.map(opp => `
- ${opp.title} (${opp.type}, Prioridad: ${opp.priority})
  Descripción: ${opp.description}
  Sección: ${opp.section || "N/A"}
`).join("\n")}

CÓDIGO A ANALIZAR:
\`\`\`typescript
${codeContext}
\`\`\`

INSTRUCCIONES:
1. Analiza el código fuente (Next.js, TypeScript, React) en detalle
2. Encuentra entre ${minRecommendations} y ${maxRecommendations} problemas técnicos relacionados con las recomendaciones del Agente 1
3. ${overallScore < 50 ? "Sé exhaustivo: identifica TODOS los anti-patterns, problemas de estructura, performance, accesibilidad, SEO, y mejores prácticas." : overallScore < 70 ? "Identifica los problemas técnicos más importantes y algunos menores." : "Enfócate en optimizaciones y mejores prácticas."}
4. Genera oportunidades adicionales basadas en el análisis del código
5. No repitas las oportunidades del Agente 1, complementa o profundiza
6. Para cada problema, identifica EXACTAMENTE dónde está en el código

IMPORTANTE: Para cada oportunidad DEBES incluir:
- route: La ruta del archivo/página (ej: "/demo/mala/page.tsx", "/demo/decente/products/page.tsx")
- codeSection: La sección específica del código afectada (ej: "Hero Section", "Navigation", "Footer")
- change: El cambio específico recomendado (ej: "Agregar alt text a imagen", "Cambiar H1 a H2", "Agregar aria-label")

Responde en formato JSON:
{
  "opportunities": [
    {
      "id": "unique-id",
      "type": "performance|ux|seo|accessibility|conversion",
      "priority": "high|medium|low",
      "impact": "high|medium|low",
      "effort": "high|medium|low",
      "title": "Título descriptivo del problema en el código",
      "description": "Descripción técnica del problema encontrado en el código",
      "section": "sección afectada (opcional)",
      "element": "elemento afectado (opcional)",
      "currentState": "Estado actual del código",
      "expectedImprovement": "Mejora esperada en el código",
      "route": "ruta del archivo/página",
      "codeSection": "sección del código afectada",
      "change": "cambio específico recomendado"
    }
  ]
}
`
}

function createImprovementsPrompt(
  dataOpportunities: Opportunity[],
  codeOpportunities: Opportunity[],
  pageData: WebPageData,
  codeContext: string
): string {
  return `
Como AGENTE 3 (Generador de Mejoras), combina las recomendaciones de ambos agentes y genera mejoras específicas.

OPORTUNIDADES DEL AGENTE 1 (Analizador de Datos):
${dataOpportunities.map(opp => `
- ${opp.title} (${opp.type}, Prioridad: ${opp.priority})
  Descripción: ${opp.description}
  Sección: ${opp.section || "N/A"}
  Estado actual: ${opp.currentState}
`).join("\n")}

OPORTUNIDADES DEL AGENTE 2 (Analizador de Código):
${codeOpportunities.map(opp => `
- ${opp.title} (${opp.type}, Prioridad: ${opp.priority})
  Descripción: ${opp.description}
  Sección: ${opp.section || "N/A"}
  Estado actual: ${opp.currentState}
`).join("\n")}

CONTEXTO:
- URL: ${pageData.url}
- Framework: Next.js 14+ (App Router)
- TypeScript estricto
- Shadcn UI + Tailwind CSS

CÓDIGO ACTUAL:
\`\`\`typescript
${codeContext.substring(0, 2000)}...
\`\`\`

INSTRUCCIONES:
1. Combina y prioriza las oportunidades de ambos agentes
2. Genera mejoras específicas y accionables
3. Incluye ejemplos de código cuando sea relevante
4. Proporciona métricas esperadas de mejora
5. Justifica técnicamente cada solución
6. Prioriza mejoras de alto impacto y bajo esfuerzo

Responde en formato JSON:
{
  "improvements": [
    {
      "id": "unique-id",
      "opportunityId": "id-de-oportunidad-combinada",
      "title": "Título de la mejora",
      "description": "Descripción detallada",
      "solution": "Solución propuesta",
      "codeExample": "Código de ejemplo (opcional)",
      "expectedMetrics": [
        {
          "metric": "nombre de métrica",
          "current": "valor actual",
          "expected": "valor esperado",
          "improvement": "descripción de mejora"
        }
      ],
      "technicalJustification": "Justificación técnica"
    }
  ]
}
`
}

function createFinalPromptTemplate(
  improvements: Improvement[],
  pageData: WebPageData,
  codeContext: string,
  opportunities: Opportunity[]
): string {
  // Agrupar mejoras por sección/ruta
  const improvementsBySection = new Map<string, { improvements: Improvement[], route: string }>()
  
  opportunities.forEach(opp => {
    const section = opp.section || opp.codeSection || "General"
    const route = opp.route || pageData.url
    const key = `${route}::${section}`
    
    if (!improvementsBySection.has(key)) {
      improvementsBySection.set(key, { improvements: [], route })
    }
    
    const matchingImprovements = improvements.filter(imp => 
      imp.opportunityId === opp.id || 
      imp.title.toLowerCase().includes(opp.title.toLowerCase())
    )
    
    improvementsBySection.get(key)!.improvements.push(...matchingImprovements)
  })

  return `
Como AGENTE 4 (Generador de Prompt Final), crea prompts SUPER VERBOSE y EXPLICATIVOS para implementación.

MEJORAS A IMPLEMENTAR:
${improvements.map((imp, idx) => `
${idx + 1}. ${imp.title}
   Descripción COMPLETA: ${imp.description}
   Solución DETALLADA: ${imp.solution}
   Justificación técnica: ${imp.technicalJustification}
   ${imp.codeExample ? `Código de ejemplo:\n\`\`\`typescript\n${imp.codeExample}\n\`\`\`` : ""}
   Métricas esperadas:
   ${imp.expectedMetrics.map(m => `   - ${m.metric}: ${m.current} → ${m.expected} (${m.improvement})`).join("\n   ")}
`).join("\n\n")}

OPORTUNIDADES IDENTIFICADAS (con rutas y secciones):
${opportunities.map(opp => `
- ${opp.title}
  Ruta: ${opp.route || "N/A"}
  Sección: ${opp.section || opp.codeSection || "N/A"}
  Cambio requerido: ${opp.change || opp.expectedImprovement}
`).join("\n")}

CONTEXTO DEL PROYECTO:
- URL analizada: ${pageData.url}
- Framework: Next.js 14+ (App Router)
- TypeScript estricto
- Shadcn UI + Tailwind CSS
- Estructura: App Router con componentes funcionales

CÓDIGO ACTUAL COMPLETO:
\`\`\`typescript
${codeContext}
\`\`\`

INSTRUCCIONES CRÍTICAS:
1. Crea un prompt PRINCIPAL super detallado que explique TODO el contexto
2. Crea prompts ESPECÍFICOS por sección/ruta que indiquen EXACTAMENTE qué modificar
3. Cada prompt por sección debe:
   - Especificar la RUTA EXACTA del archivo (ej: "/demo/mala/page.tsx")
   - Identificar la SECCIÓN EXACTA del código (ej: "Hero Section", líneas 45-60)
   - Describir QUÉ cambiar, CÓMO cambiarlo, y POR QUÉ
   - Incluir código ANTES y DESPUÉS cuando sea relevante
   - Ser extremadamente claro y sin ambigüedades
4. El prompt principal debe ser una introducción completa al proyecto y las mejoras
5. Los prompts por sección deben ser independientes y ejecutables
6. Sé EXTREMADAMENTE VERBOSE - explica cada detalle, cada paso, cada consideración

ESTRUCTURA REQUERIDA:
- prompt: Prompt principal super detallado (mínimo 500 palabras)
- sectionPrompts: Array de prompts, uno por cada sección/ruta única
  - Cada sectionPrompt debe tener: 
    * section (nombre de la sección)
    * route (ruta exacta del archivo)
    * elementId (ID del elemento HTML/React que se modificará, ej: "hero-heading", "product-card-1", "nav-menu")
    * prompt (prompt estructurado y directo para web editor - ver formato abajo)
    * changes (array de cambios específicos)

FORMATO DEL PROMPT PARA WEB EDITOR:
El prompt debe ser ESTRUCTURADO y DIRECTO. El agente web editor ya sabe que tiene que editar algo, así que el prompt debe ser claro y conciso:

Formato:
---
SECCIÓN: [nombre de la sección]
RUTA: [ruta del archivo]
ELEMENTO ID: [id del elemento]

CAMBIOS A REALIZAR:
1. [Cambio específico 1]
2. [Cambio específico 2]
...

INSTRUCCIONES:
- [Instrucción específica 1]
- [Instrucción específica 2]
...

CÓDIGO ACTUAL (si aplica):
[Fragmento de código relevante]

CÓDIGO ESPERADO (si aplica):
[Código después del cambio]
---

Responde en formato JSON:
{
  "id": "unique-id",
  "timestamp": "${new Date().toISOString()}",
  "context": {
    "projectType": "Next.js App Router",
    "techStack": ["Next.js", "TypeScript", "React", "Tailwind CSS", "Shadcn UI"],
    "currentCode": "Resumen del código actual"
  },
  "improvements": [...mejoras completas...],
  "prompt": "Prompt PRINCIPAL super detallado y verbose (mínimo 500 palabras) que explique TODO el contexto, las mejoras generales, y cómo proceder",
  "instructions": ["Instrucción detallada 1", "Instrucción detallada 2", ...],
  "sectionPrompts": [
    {
      "section": "Nombre de la sección (ej: Hero Section, Navigation, Footer)",
      "route": "Ruta exacta del archivo (ej: /demo/mala/page.tsx)",
      "elementId": "ID del elemento HTML/React que se modificará (ej: hero-heading, product-card-1, nav-menu)",
      "prompt": "Prompt ESTRUCTURADO y DIRECTO para web editor. Formato:\n---\nSECCIÓN: [nombre]\nRUTA: [ruta]\nELEMENTO ID: [id]\n\nCAMBIOS A REALIZAR:\n1. [cambio 1]\n2. [cambio 2]\n\nINSTRUCCIONES:\n- [instrucción 1]\n- [instrucción 2]\n\nCÓDIGO ACTUAL:\n[código antes]\n\nCÓDIGO ESPERADO:\n[código después]\n---",
      "changes": ["Cambio específico 1", "Cambio específico 2", ...]
    }
  ]
}
`
}
