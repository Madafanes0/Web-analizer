import { NextResponse } from "next/server"
import { 
  agent1_AnalyzeData, 
  agent2_AnalyzeCode, 
  agent3_GenerateImprovements, 
  agent4_GenerateFinalPrompt 
} from "@/lib/services/ai-service"
import { mockDataVersions, webMala, webDecente, webPerfecta } from "@/lib/data/mock-data"
import type { AnalysisResult, WebPageData } from "@/lib/types"
import { readFileSync } from "fs"
import { join } from "path"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { version = "decente" } = body // "mala" | "decente" | "perfecta"

    // Seleccionar datos según la versión
    const pageData: WebPageData = mockDataVersions[version as keyof typeof mockDataVersions] || webDecente

    // Leer código de las páginas demo según la versión
    const codeContext = await getCodeContext(version)

    // Calcular score primero para determinar número de recomendaciones
    const overallScore = calculateOverallScore(pageData).overall

    // ============================================================================
    // AGENTE 1: Analizar datos
    // ============================================================================
    console.log("🤖 Agente 1: Analizando datos...")
    const dataOpportunities = await agent1_AnalyzeData(pageData, overallScore)

    // ============================================================================
    // AGENTE 2: Analizar código basándose en recomendaciones del Agente 1
    // ============================================================================
    console.log("🤖 Agente 2: Analizando código...")
    const codeOpportunities = await agent2_AnalyzeCode(dataOpportunities, codeContext, overallScore)

    // ============================================================================
    // AGENTE 3: Generar mejoras combinando ambos análisis
    // ============================================================================
    console.log("🤖 Agente 3: Generando mejoras...")
    const improvements = await agent3_GenerateImprovements(
      dataOpportunities,
      codeOpportunities,
      pageData,
      codeContext
    )

    // Combinar todas las oportunidades
    const allOpportunities = [...dataOpportunities, ...codeOpportunities]

    // ============================================================================
    // AGENTE 4: Generar prompt final
    // ============================================================================
    console.log("🤖 Agente 4: Generando prompt final...")
    const generatedPrompt = await agent4_GenerateFinalPrompt(
      improvements,
      pageData,
      codeContext,
      allOpportunities
    )

    // Calcular scores generales (ya calculado arriba, pero lo mantenemos para consistencia)
    const scores = calculateOverallScore(pageData)

    const result: AnalysisResult = {
      pageData,
      opportunities: allOpportunities,
      improvements,
      generatedPrompt,
      overallScore: scores
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error in analyze route:", error)
    return NextResponse.json(
      { error: "Error al analizar la página web", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

async function getCodeContext(version: string): Promise<string> {
  try {
    const basePath = join(process.cwd(), "app", "demo", version)
    
    // Leer código de las páginas según la versión
    const mainPagePath = join(basePath, "page.tsx")
    const productsPagePath = join(basePath, "products", "page.tsx")
    const aboutPagePath = join(basePath, "about", "page.tsx")

    const mainCode = readFileSync(mainPagePath, "utf-8")
    const productsCode = readFileSync(productsPagePath, "utf-8")
    const aboutCode = readFileSync(aboutPagePath, "utf-8")

    return `
// PÁGINA PRINCIPAL (/demo/${version}/page.tsx)
${mainCode}

// PÁGINA DE PRODUCTOS (/demo/${version}/products/page.tsx)
${productsCode}

// PÁGINA ACERCA DE (/demo/${version}/about/page.tsx)
${aboutCode}
`
  } catch (error) {
    console.warn("No se pudo leer el código, usando contexto vacío:", error)
    return "// Código no disponible"
  }
}

function calculateOverallScore(pageData: WebPageData) {
  // Cálculo simplificado de scores
  const performanceScore = Math.max(0, 100 - 
    (pageData.metrics.performance.lcp > 2500 ? 20 : 0) -
    (pageData.metrics.performance.fid > 100 ? 20 : 0) -
    (pageData.metrics.performance.cls > 0.1 ? 20 : 0)
  )

  const uxScore = Math.max(0, 100 - 
    pageData.metrics.interactions.bounceRate * 0.5 -
    (pageData.metrics.interactions.avgTimeOnPage < 30 ? 20 : 0)
  )

  const seoScore = Math.max(0, 100 -
    (!pageData.metrics.seo.hasMetaDescription ? 30 : 0) -
    (pageData.metrics.seo.headingStructure.h1 > 1 ? 20 : 0) -
    (pageData.metrics.seo.imagesWithoutAlt * 10)
  )

  const accessibilityScore = Math.max(0, 100 -
    (pageData.metrics.accessibility.contrastIssues * 15) -
    (pageData.metrics.accessibility.missingAriaLabels * 10) -
    (pageData.metrics.accessibility.keyboardNavigationIssues * 15)
  )

  const conversionScore = Math.max(0, 100 -
    (pageData.structure.forms[0]?.completionRate < 50 ? 30 : 0) -
    (pageData.metrics.interactions.bounceRate > 40 ? 20 : 0)
  )

  const overall = Math.round(
    (performanceScore + uxScore + seoScore + accessibilityScore + conversionScore) / 5
  )

  return {
    performance: Math.round(performanceScore),
    ux: Math.round(uxScore),
    seo: Math.round(seoScore),
    accessibility: Math.round(accessibilityScore),
    conversion: Math.round(conversionScore),
    overall
  }
}
