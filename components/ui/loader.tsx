// Loader inspirado en lolasux.com
"use client"

export function Loader({ message = "Analizando..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Web Analyzer Agent
          </h2>
        </div>

        {/* Animated circles */}
        <div className="flex justify-center items-center space-x-2 mb-6">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-3 h-3 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>

        {/* Message */}
        <p className="text-center text-gray-600 font-medium">{message}</p>

        {/* Progress bar */}
        <div className="mt-6 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export function AgentLoader({ agent, step }: { agent: number; step: string }) {
  const agentNames = [
    "Analizador de Datos",
    "Analizador de Código",
    "Generador de Mejoras",
    "Generador de Prompt Final"
  ]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Agente {agent}
          </h2>
          <p className="text-gray-600 mt-2">{agentNames[agent - 1]}</p>
        </div>

        {/* Animated gradient circles */}
        <div className="flex justify-center items-center mb-6">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-2 border-4 border-purple-200 rounded-full"></div>
            <div className="absolute inset-2 border-4 border-purple-600 rounded-full border-t-transparent animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }}></div>
          </div>
        </div>

        <p className="text-center text-gray-600 font-medium mb-2">{step}</p>
        
        {/* Progress indicator */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Progreso</span>
            <span>{agent}/4</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-500"
              style={{ width: `${(agent / 4) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}
