"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { AgentLoader } from "@/components/ui/loader"
import type { AnalysisResult, Opportunity, Improvement } from "@/lib/types"
import Link from "next/link"

export default function DashboardPage() {
  const [loading, setLoading] = useState(false)
  const [currentAgent, setCurrentAgent] = useState<number>(0)
  const [currentStep, setCurrentStep] = useState<string>("")
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedVersion, setSelectedVersion] = useState<"mala" | "decente" | "perfecta">("decente")

  const handleAnalyze = async () => {
    setLoading(true)
    setError(null)
    setCurrentAgent(1)
    setCurrentStep("Analizando datos de métricas...")
    
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ version: selectedVersion }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error al analizar")
      }

      // Simular progreso de agentes
      setTimeout(() => {
        setCurrentAgent(2)
        setCurrentStep("Analizando código fuente...")
      }, 2000)
      
      setTimeout(() => {
        setCurrentAgent(3)
        setCurrentStep("Generando mejoras...")
      }, 4000)
      
      setTimeout(() => {
        setCurrentAgent(4)
        setCurrentStep("Generando prompt final...")
      }, 6000)

      const result = await response.json()
      setAnalysisResult(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
      setCurrentAgent(0)
      setCurrentStep("")
    }
  }

  const copyPrompt = () => {
    if (analysisResult?.generatedPrompt.prompt) {
      navigator.clipboard.writeText(analysisResult.generatedPrompt.prompt)
      alert("Prompt copiado al portapapeles")
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "performance":
        return "bg-blue-500"
      case "ux":
        return "bg-purple-500"
      case "seo":
        return "bg-green-500"
      case "accessibility":
        return "bg-orange-500"
      case "conversion":
        return "bg-pink-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">Web Analyzer Agent</h1>
            <Link href="/" className="text-blue-600 hover:underline">
              ← Volver al inicio
            </Link>
          </div>
          <p className="text-gray-600">
            Analiza el sitio web demo y genera recomendaciones de mejora con IA
          </p>
        </div>

        {/* Version Selector and Action Button */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Seleccionar Tipo de Web a Analizar</CardTitle>
            <CardDescription>
              Elige el tipo de sitio web que quieres analizar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setSelectedVersion("mala")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedVersion === "mala"
                      ? "border-red-500 bg-red-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Web Muy Mala</h3>
                  <p className="text-sm text-gray-600">
                    Múltiples problemas críticos: performance, SEO, accesibilidad
                  </p>
                </button>
                <button
                  onClick={() => setSelectedVersion("decente")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedVersion === "decente"
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Web Decente</h3>
                  <p className="text-sm text-gray-600">
                    Algunos problemas, pero funcional. Mejoras moderadas necesarias
                  </p>
                </button>
                <button
                  onClick={() => setSelectedVersion("perfecta")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedVersion === "perfecta"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Web Perfecta</h3>
                  <p className="text-sm text-gray-600">
                    Excelente en todos los aspectos. Optimizaciones menores
                  </p>
                </button>
              </div>
              <Button 
                onClick={handleAnalyze} 
                disabled={loading}
                size="lg"
                className="w-full"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Analizando con 4 agentes...
                  </span>
                ) : (
                  `Analizar Web ${selectedVersion === "mala" ? "Muy Mala" : selectedVersion === "decente" ? "Decente" : "Perfecta"}`
                )}
              </Button>
              <p className="text-sm text-gray-500 text-center">
                El análisis usará datos hardcodeados y analizará el código de /demo, /demo/products, /demo/about
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Loader */}
        {loading && currentAgent > 0 && (
          <AgentLoader agent={currentAgent} step={currentStep} />
        )}

        {/* Error Message */}
        {error && (
          <Card className="mb-8 border-red-500">
            <CardContent className="pt-6">
              <p className="text-red-600">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {analysisResult && (
          <div className="space-y-6">
            {/* Overall Score */}
            <Card>
              <CardHeader>
                <CardTitle>Resumen Ejecutivo</CardTitle>
                <CardDescription>Puntuación general y métricas clave</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {analysisResult.overallScore.overall}
                    </div>
                    <div className="text-sm text-gray-600">General</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{analysisResult.overallScore.performance}</div>
                    <div className="text-xs text-gray-600">Performance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{analysisResult.overallScore.ux}</div>
                    <div className="text-xs text-gray-600">UX</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{analysisResult.overallScore.seo}</div>
                    <div className="text-xs text-gray-600">SEO</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{analysisResult.overallScore.accessibility}</div>
                    <div className="text-xs text-gray-600">Accesibilidad</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{analysisResult.overallScore.conversion}</div>
                    <div className="text-xs text-gray-600">Conversión</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs for different sections */}
            <Tabs defaultValue="opportunities" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="opportunities">Oportunidades</TabsTrigger>
                <TabsTrigger value="improvements">Mejoras</TabsTrigger>
                <TabsTrigger value="prompt">Prompt Principal</TabsTrigger>
                <TabsTrigger value="section-prompts">Prompts por Sección</TabsTrigger>
              </TabsList>

              {/* Opportunities Tab */}
              <TabsContent value="opportunities" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Oportunidades Identificadas</CardTitle>
                    <CardDescription>
                      {analysisResult.opportunities.length} áreas de oportunidad encontradas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysisResult.opportunities.map((opp: Opportunity) => (
                        <Card key={opp.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-semibold">{opp.title}</h3>
                              <div className="flex gap-2">
                                <Badge className={getTypeColor(opp.type)}>
                                  {opp.type}
                                </Badge>
                                <Badge className={getPriorityColor(opp.priority)}>
                                  {opp.priority}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-gray-600 mb-2">{opp.description}</p>
                            {opp.section && (
                              <p className="text-sm text-gray-500">
                                Sección: {opp.section}
                              </p>
                            )}
                            {/* Campos específicos del Agente 2 */}
                            {opp.route && (
                              <div className="mt-2 space-y-1 text-sm">
                                <p className="text-gray-500">
                                  📍 <strong>Ruta:</strong> {opp.route}
                                </p>
                                {opp.codeSection && (
                                  <p className="text-gray-500">
                                    📄 <strong>Sección código:</strong> {opp.codeSection}
                                  </p>
                                )}
                                {opp.change && (
                                  <p className="text-gray-500">
                                    🔧 <strong>Cambio:</strong> {opp.change}
                                  </p>
                                )}
                              </div>
                            )}
                            <div className="mt-3 flex gap-4 text-sm">
                              <span>Impacto: <strong>{opp.impact}</strong></span>
                              <span>Esfuerzo: <strong>{opp.effort}</strong></span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Improvements Tab */}
              <TabsContent value="improvements" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Mejoras Propuestas</CardTitle>
                    <CardDescription>
                      {analysisResult.improvements.length} mejoras específicas generadas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysisResult.improvements.map((imp: Improvement) => (
                        <Card key={imp.id}>
                          <CardContent className="pt-6">
                            <h3 className="text-lg font-semibold mb-2">{imp.title}</h3>
                            <p className="text-gray-600 mb-3">{imp.description}</p>
                            <div className="bg-gray-50 p-4 rounded mb-3">
                              <p className="font-semibold mb-1">Solución:</p>
                              <p className="text-sm">{imp.solution}</p>
                            </div>
                            {imp.codeExample && (
                              <div className="bg-gray-900 text-gray-100 p-4 rounded mb-3 font-mono text-xs overflow-x-auto">
                                <pre>{imp.codeExample}</pre>
                              </div>
                            )}
                            {imp.expectedMetrics.length > 0 && (
                              <div className="mt-3">
                                <p className="font-semibold mb-2">Métricas Esperadas:</p>
                                <ul className="list-disc list-inside space-y-1 text-sm">
                                  {imp.expectedMetrics.map((metric, idx) => (
                                    <li key={idx}>
                                      {metric.metric}: {metric.current} → {metric.expected} ({metric.improvement})
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Generated Prompt Tab */}
              <TabsContent value="prompt" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Prompt Principal para Implementación</CardTitle>
                    <CardDescription>
                      Prompt completo y detallado con todo el contexto
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-end">
                        <Button onClick={copyPrompt} variant="outline">
                          Copiar Prompt Principal
                        </Button>
                      </div>
                      <Textarea
                        readOnly
                        value={analysisResult.generatedPrompt.prompt}
                        className="min-h-[400px] font-mono text-sm"
                      />
                      {analysisResult.generatedPrompt.instructions.length > 0 && (
                        <div className="mt-4">
                          <p className="font-semibold mb-2">Instrucciones Generales:</p>
                          <ol className="list-decimal list-inside space-y-1 text-sm">
                            {analysisResult.generatedPrompt.instructions.map((instruction, idx) => (
                              <li key={idx}>{instruction}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Section Prompts Tab */}
              <TabsContent value="section-prompts" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Prompts por Sección</CardTitle>
                    <CardDescription>
                      Prompts específicos y detallados para cada sección/ruta
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {analysisResult.generatedPrompt.sectionPrompts && analysisResult.generatedPrompt.sectionPrompts.length > 0 ? (
                        analysisResult.generatedPrompt.sectionPrompts.map((sectionPrompt, idx) => (
                          <Card key={idx}>
                            <CardHeader>
                              <CardTitle className="text-lg">
                                {sectionPrompt.section}
                              </CardTitle>
                              <CardDescription className="space-y-1">
                                <div>
                                  📍 <strong>Ruta:</strong> <code className="text-xs bg-gray-100 px-2 py-1 rounded">{sectionPrompt.route}</code>
                                </div>
                                {sectionPrompt.elementId && (
                                  <div>
                                    🆔 <strong>Elemento ID:</strong> <code className="text-xs bg-blue-100 px-2 py-1 rounded text-blue-700">{sectionPrompt.elementId}</code>
                                  </div>
                                )}
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div>
                                  <p className="font-semibold mb-2">Cambios a realizar:</p>
                                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                                    {sectionPrompt.changes.map((change, changeIdx) => (
                                      <li key={changeIdx}>{change}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <p className="font-semibold mb-2">Prompt detallado:</p>
                                  <Textarea
                                    readOnly
                                    value={sectionPrompt.prompt}
                                    className="min-h-[200px] font-mono text-xs"
                                  />
                                </div>
                                <Button
                                  onClick={() => {
                                    navigator.clipboard.writeText(sectionPrompt.prompt)
                                    alert(`Prompt de ${sectionPrompt.section} copiado`)
                                  }}
                                  variant="outline"
                                  size="sm"
                                >
                                  Copiar Prompt de esta Sección
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-8">
                          No hay prompts por sección disponibles aún
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}
