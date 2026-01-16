# Plan de Desarrollo: Agente de Análisis Web con IA

## 📋 Visión General del Proyecto

Crear un agente inteligente que analice datos de páginas web (tráfico, interacciones, métricas) para identificar áreas de oportunidad y generar mejoras automatizadas mediante prompts para otra IA.

---

## 🎯 Objetivos del Sistema

1. **Recolección de Datos**: Capturar métricas de páginas web (tráfico, interacciones, comportamiento)
2. **Análisis Inteligente**: Usar IA para identificar secciones débiles y áreas de oportunidad
3. **Generación de Mejoras**: Crear propuestas de mejora específicas
4. **Generación de Prompts**: Crear prompts optimizados para otra IA que implemente las mejoras

---

## 🏗️ Arquitectura del Sistema

### Flujo de Datos:
```
Input (URL/Data) → Recolección → Análisis IA → Identificación de Oportunidades → 
Generación de Mejoras → Creación de Prompt → Output (Prompt + Recomendaciones)
```

### Componentes Principales:
1. **Data Collector**: Recolecta datos de la página web
2. **AI Analyzer**: Analiza datos y encuentra oportunidades
3. **Improvement Generator**: Genera mejoras específicas
4. **Prompt Builder**: Crea prompts para implementación
5. **UI Dashboard**: Interfaz para visualizar resultados

---

## 📦 Stack Tecnológico

- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript
- **UI**: Shadcn UI + Tailwind CSS
- **IA**: OpenAI API / Anthropic Claude API
- **Data Collection**: 
  - Web Scraping (Puppeteer/Playwright)
  - Google Analytics API (opcional)
  - Custom tracking events
- **Base de Datos**: 
  - Vercel Postgres (para historial)
  - O JSON files para MVP
- **Deployment**: Vercel

---

## 📝 Pasos Detallados de Implementación

### FASE 1: Setup Inicial del Proyecto

#### Paso 1.1: Inicializar Proyecto Next.js
- Crear proyecto con `create-next-app`
- Configurar TypeScript estricto
- Instalar dependencias base (Shadcn UI, Tailwind)
- Configurar estructura de carpetas

#### Paso 1.2: Configurar Variables de Entorno
- API keys para servicios de IA
- Configuración de base de datos (si aplica)
- Variables de entorno para diferentes ambientes

#### Paso 1.3: Setup de Shadcn UI
- Instalar componentes base necesarios
- Configurar tema y estilos
- Preparar layout base

---

### FASE 2: Estructura de Datos y Modelos

#### Paso 2.1: Definir Tipos TypeScript
- `WebPageData`: Estructura de datos de entrada
- `AnalysisResult`: Resultado del análisis
- `Opportunity`: Área de oportunidad identificada
- `Improvement`: Propuesta de mejora
- `GeneratedPrompt`: Prompt generado para implementación

#### Paso 2.2: Crear Schemas de Validación
- Usar Zod para validar datos de entrada
- Validar respuestas de APIs de IA
- Validar estructura de prompts generados

---

### FASE 3: Módulo de Recolección de Datos

#### Paso 3.1: Data Collector Service
- **Web Scraping**: Usar Puppeteer/Playwright para extraer:
  - Estructura HTML
  - Métricas de rendimiento (LCP, FID, CLS)
  - Elementos interactivos
  - Imágenes y recursos
  - Estructura de navegación

#### Paso 3.2: Métricas de Interacción (Simuladas para MVP)
- Crear sistema para simular o recibir:
  - Tasa de rebote por sección
  - Tiempo en página
  - Clicks por elemento
  - Scroll depth
  - Formularios abandonados

#### Paso 3.3: API Route para Recolección
- Endpoint `/api/collect` que:
  - Recibe URL o datos
  - Ejecuta recolección
  - Retorna datos estructurados

---

### FASE 4: Módulo de Análisis con IA

#### Paso 4.1: AI Service Layer
- Crear servicio abstracto para múltiples proveedores de IA
- Implementar cliente para OpenAI/Anthropic
- Manejo de errores y rate limiting

#### Paso 4.2: Prompt de Análisis
- Crear prompt template para análisis que incluya:
  - Contexto del proyecto
  - Datos de entrada estructurados
  - Criterios de evaluación (UX, performance, SEO, accesibilidad)
  - Formato de respuesta esperado

#### Paso 4.3: Análisis de Oportunidades
- Endpoint `/api/analyze` que:
  - Recibe datos recolectados
  - Envía a IA con prompt de análisis
  - Parsea respuesta estructurada
  - Identifica áreas de oportunidad

#### Paso 4.4: Categorización de Oportunidades
- Clasificar oportunidades por:
  - Tipo: Performance, UX, SEO, Accesibilidad, Conversión
  - Prioridad: Alta, Media, Baja
  - Impacto: Alto, Medio, Bajo
  - Esfuerzo: Alto, Medio, Bajo

---

### FASE 5: Generador de Mejoras

#### Paso 5.1: Improvement Generator Service
- Endpoint `/api/improvements` que:
  - Recibe oportunidades identificadas
  - Genera mejoras específicas y accionables
  - Incluye ejemplos de código cuando sea relevante
  - Prioriza mejoras por impacto/esfuerzo

#### Paso 5.2: Prompt Template para Mejoras
- Template que genere mejoras con:
  - Descripción clara del problema
  - Solución propuesta
  - Justificación técnica
  - Métricas esperadas de mejora

---

### FASE 6: Generador de Prompts para Implementación

#### Paso 6.1: Prompt Builder Service
- Endpoint `/api/generate-prompt` que:
  - Recibe mejoras identificadas
  - Genera prompt estructurado para otra IA
  - Incluye contexto técnico necesario
  - Especifica formato de salida esperado

#### Paso 6.2: Template de Prompt de Implementación
- Estructura del prompt que incluya:
  - Contexto del proyecto (Next.js, TypeScript, etc.)
  - Lista de mejoras a implementar
  - Código actual relevante (si aplica)
  - Especificaciones técnicas
  - Formato de entrega esperado

---

### FASE 7: Interfaz de Usuario

#### Paso 7.1: Página Principal (Dashboard)
- Formulario para ingresar URL o subir datos
- Botón de análisis
- Loading states durante procesamiento
- Visualización de resultados

#### Paso 7.2: Vista de Resultados
- **Sección 1: Resumen Ejecutivo**
  - Métricas clave
  - Score general
  - Top 3 oportunidades

- **Sección 2: Oportunidades Identificadas**
  - Lista de oportunidades con:
    - Categoría
    - Prioridad
    - Descripción
    - Impacto esperado

- **Sección 3: Mejoras Propuestas**
  - Detalle de cada mejora
  - Código de ejemplo (si aplica)
  - Métricas esperadas

- **Sección 4: Prompt Generado**
  - Prompt completo para implementación
  - Botón de copiar
  - Opción de descargar

#### Paso 7.3: Componentes UI
- Cards para oportunidades
- Badges para prioridades/categorías
- Code blocks para prompts
- Charts para métricas (opcional)
- Tabs para organizar información

---

### FASE 8: Integración y Optimización

#### Paso 8.1: Manejo de Estados
- Usar React Server Components donde sea posible
- Client components solo para interacciones
- Estado del servidor para datos de análisis

#### Paso 8.2: Caching y Performance
- Cachear resultados de análisis
- Optimizar llamadas a APIs de IA
- Implementar streaming para respuestas largas

#### Paso 8.3: Error Handling
- Manejo de errores en cada capa
- Mensajes de error user-friendly
- Retry logic para APIs externas

---

### FASE 9: Testing y Refinamiento

#### Paso 9.1: Testing Básico
- Test de componentes críticos
- Test de API routes
- Test de integración de flujo completo

#### Paso 9.2: Casos de Uso de Ejemplo
- Preparar ejemplos de páginas para demostración
- Datos de muestra para testing
- Documentación de uso

---

### FASE 10: Deployment

#### Paso 10.1: Preparación para Vercel
- Configurar `vercel.json` si es necesario
- Asegurar variables de entorno
- Optimizar build

#### Paso 10.2: Deployment
- Conectar repo a Vercel
- Configurar dominio (opcional)
- Verificar funcionamiento en producción

---

## 📁 Estructura de Carpetas Propuesta

```
/
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx              # Página principal
│   │   ├── results/
│   │   │   └── page.tsx          # Vista de resultados
│   │   └── layout.tsx
│   ├── api/
│   │   ├── collect/
│   │   │   └── route.ts          # Recolección de datos
│   │   ├── analyze/
│   │   │   └── route.ts          # Análisis con IA
│   │   ├── improvements/
│   │   │   └── route.ts          # Generación de mejoras
│   │   └── generate-prompt/
│   │       └── route.ts          # Generación de prompt
│   └── layout.tsx
├── components/
│   ├── ui/                       # Shadcn components
│   ├── dashboard/
│   │   ├── analysis-form.tsx
│   │   ├── results-summary.tsx
│   │   ├── opportunities-list.tsx
│   │   ├── improvements-list.tsx
│   │   └── prompt-display.tsx
│   └── shared/
├── lib/
│   ├── services/
│   │   ├── ai-service.ts         # Cliente de IA
│   │   ├── data-collector.ts     # Recolección
│   │   ├── analyzer.ts           # Lógica de análisis
│   │   ├── improvement-generator.ts
│   │   └── prompt-builder.ts
│   ├── types/
│   │   └── index.ts              # Tipos TypeScript
│   ├── utils/
│   │   └── validation.ts        # Schemas Zod
│   └── prompts/
│       ├── analysis-prompt.ts
│       ├── improvement-prompt.ts
│       └── implementation-prompt.ts
├── public/
└── package.json
```

---

## 🔑 Consideraciones Importantes

### Para el MVP:
1. **Datos Simulados**: Para demostración, podemos usar datos de ejemplo o simular métricas
2. **IA Simplificada**: Empezar con un solo proveedor (OpenAI)
3. **Sin Base de Datos**: Usar estado en memoria o archivos JSON para MVP
4. **Web Scraping Básico**: Implementación simple, sin manejo complejo de SPAs

### Escalabilidad Futura:
1. Integración con Google Analytics
2. Base de datos para historial
3. Múltiples proveedores de IA
4. Web scraping avanzado con Puppeteer
5. Sistema de autenticación
6. Exportación de reportes

---

## 🎨 Diseño UI/UX

- **Estilo**: Moderno, limpio, profesional
- **Colores**: Esquema de colores para prioridades (rojo/amarillo/verde)
- **Responsive**: Mobile-first approach
- **Accesibilidad**: WCAG 2.1 AA compliance
- **Feedback Visual**: Loading states, progress indicators

---

## 📊 Métricas a Analizar (Ejemplos)

1. **Performance**:
   - LCP, FID, CLS
   - Tiempo de carga
   - Tamaño de recursos

2. **UX**:
   - Tasa de rebote
   - Tiempo en página
   - Scroll depth
   - Clicks en elementos

3. **SEO**:
   - Meta tags
   - Estructura de headings
   - Alt text en imágenes
   - URLs semánticas

4. **Accesibilidad**:
   - Contraste de colores
   - ARIA labels
   - Navegación por teclado
   - Screen reader compatibility

5. **Conversión**:
   - Formularios abandonados
   - CTA clicks
   - Flujo de usuario

---

## 🚀 Próximos Pasos

Una vez que apruebes este plan, comenzaremos con:
1. Setup inicial del proyecto
2. Configuración de dependencias
3. Creación de estructura base
4. Implementación paso a paso según este plan

¿Estás listo para comenzar con la implementación?
