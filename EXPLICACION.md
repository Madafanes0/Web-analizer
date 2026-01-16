# Explicación del Sistema de Agentes - Web Analyzer Agent

## 📋 Visión General

El Web Analyzer Agent utiliza un sistema de **4 agentes especializados** que trabajan en cadena para analizar páginas web y generar recomendaciones de mejora. Cada agente tiene un rol específico y se comunica con el siguiente para crear un análisis completo.

---

## 🤖 AGENTE 1: Analizador de Datos

### Función Principal
Analiza **únicamente los datos y métricas** de la página web sin revisar código.

### Cómo Accede a la Información
- **Fuente**: Recibe un objeto `WebPageData` con datos hardcodeados desde `/lib/data/mock-data.ts`
- **No accede al código**: Solo analiza métricas, estadísticas y estructura de datos

### Datos que Analiza
1. **Métricas de Performance**:
   - LCP (Largest Contentful Paint)
   - FID (First Input Delay)
   - CLS (Cumulative Layout Shift)
   - Tiempo de carga
   - Tamaño de recursos

2. **Métricas de Interacción**:
   - Visitas totales
   - Tasa de rebote
   - Tiempo promedio en página
   - Scroll depth
   - Clicks por elemento

3. **Métricas SEO**:
   - Presencia de meta description
   - Estructura de headings (H1, H2, H3)
   - Imágenes sin alt text
   - Links sin rel

4. **Métricas de Accesibilidad**:
   - Problemas de contraste
   - Etiquetas ARIA faltantes
   - Problemas de navegación por teclado
   - Problemas con screen readers

5. **Estructura de la Página**:
   - Secciones y sus métricas
   - Formularios y tasas de completitud
   - Navegación y clicks

### En Base a Qué se Dan las Recomendaciones
- **Comparación con estándares**: Compara métricas contra benchmarks conocidos (ej: LCP < 2500ms)
- **Análisis de patrones**: Identifica patrones problemáticos en los datos (ej: alta tasa de rebote)
- **Calificación general**: La calificación general determina cuántas recomendaciones generar:
  - **< 30 puntos**: 12-15 recomendaciones (web muy mala)
  - **30-50 puntos**: 8-12 recomendaciones (web mala)
  - **50-70 puntos**: 5-8 recomendaciones (web decente)
  - **70-90 puntos**: 3-5 recomendaciones (web buena)
  - **> 90 puntos**: 1-3 recomendaciones (web excelente)

### Output
Genera un array de `Opportunity` con:
- Tipo (performance, ux, seo, accessibility, conversion)
- Prioridad, impacto, esfuerzo
- Descripción del problema basado en datos
- Sección afectada (si aplica)

---

## 🤖 AGENTE 2: Analizador de Código

### Función Principal
Analiza el **código fuente** (Next.js, TypeScript, React) y encuentra problemas técnicos basándose en las recomendaciones del Agente 1.

### Cómo Accede al Código
- **Fuente**: Lee archivos físicos del sistema usando `fs.readFileSync()`
- **Rutas leídas**: 
  - `/app/demo/{version}/page.tsx` (página principal)
  - `/app/demo/{version}/products/page.tsx` (página de productos)
  - `/app/demo/{version}/about/page.tsx` (página acerca de)
- **Proceso**: El API route (`/app/api/analyze/route.ts`) lee estos archivos y los pasa como string al agente

### Qué Analiza
1. **Problemas técnicos relacionados con las recomendaciones del Agente 1**:
   - Si el Agente 1 detectó problemas de accesibilidad, busca código sin ARIA labels
   - Si detectó problemas SEO, busca imágenes sin alt, múltiples H1, etc.

2. **Anti-patterns y problemas de estructura**:
   - Múltiples H1 en una página
   - Imágenes sin atributos alt
   - Falta de atributos ARIA
   - Problemas de performance en el código
   - Malas prácticas de React/Next.js

3. **Análisis específico por sección**:
   - Identifica exactamente dónde está cada problema
   - Especifica la ruta del archivo
   - Identifica la sección del código afectada

### En Base a Qué se Dan las Recomendaciones
- **Recomendaciones del Agente 1**: Usa las oportunidades del Agente 1 como guía para buscar problemas en el código
- **Análisis directo del código**: Revisa el código fuente línea por línea buscando:
  - Problemas técnicos evidentes
  - Violaciones de mejores prácticas
  - Oportunidades de optimización
- **Calificación general**: Similar al Agente 1, ajusta el número de recomendaciones:
  - **< 30 puntos**: 8-12 recomendaciones técnicas
  - **30-50 puntos**: 5-8 recomendaciones
  - **50-70 puntos**: 3-5 recomendaciones
  - **70-90 puntos**: 2-3 recomendaciones
  - **> 90 puntos**: 1-2 recomendaciones

### Output
Genera un array de `Opportunity` con campos adicionales:
- `route`: Ruta exacta del archivo (ej: "/demo/mala/page.tsx")
- `codeSection`: Sección específica del código (ej: "Hero Section", "Navigation")
- `change`: Cambio específico recomendado (ej: "Agregar alt text a imagen")

---

## 🤖 AGENTE 3: Generador de Mejoras

### Función Principal
Combina las recomendaciones de los Agentes 1 y 2, y genera **mejoras específicas y accionables** con ejemplos de código.

### Cómo Accede a la Información
- **Input del Agente 1**: Array de oportunidades basadas en datos
- **Input del Agente 2**: Array de oportunidades basadas en código
- **Contexto adicional**: 
  - Datos completos de la página (`WebPageData`)
  - Código fuente completo (para referencia)

### Qué Hace
1. **Combina y prioriza**:
   - Toma todas las oportunidades de ambos agentes
   - Identifica duplicados o complementos
   - Prioriza por impacto y esfuerzo

2. **Genera mejoras específicas**:
   - Para cada oportunidad, crea una mejora detallada
   - Incluye solución técnica específica
   - Proporciona ejemplos de código cuando es relevante
   - Establece métricas esperadas de mejora

3. **Justifica técnicamente**:
   - Explica por qué cada mejora es necesaria
   - Proporciona contexto técnico
   - Relaciona mejoras con métricas

### En Base a Qué se Generan las Mejoras
- **Oportunidades combinadas**: Usa todas las oportunidades de los Agentes 1 y 2
- **Contexto técnico**: Framework (Next.js), stack (TypeScript, React, Tailwind)
- **Mejores prácticas**: Aplica estándares de la industria
- **Priorización**: Enfoca en mejoras de alto impacto y bajo esfuerzo

### Output
Genera un array de `Improvement` con:
- Título y descripción detallada
- Solución propuesta
- Código de ejemplo (cuando aplica)
- Métricas esperadas de mejora
- Justificación técnica

---

## 🤖 AGENTE 4: Generador de Prompt Final

### Función Principal
Crea **prompts super detallados y verbose** que otra IA puede usar para implementar las mejoras. Genera un prompt principal y prompts específicos por sección.

### Cómo Accede a la Información
- **Input del Agente 3**: Array de mejoras generadas
- **Oportunidades completas**: Todas las oportunidades de los Agentes 1 y 2 (para tener contexto de rutas y secciones)
- **Código completo**: Todo el código fuente para referencia
- **Datos de la página**: Para contexto adicional

### Qué Genera
1. **Prompt Principal**:
   - Introducción completa al proyecto
   - Contexto técnico detallado
   - Resumen de todas las mejoras
   - Instrucciones generales de implementación
   - Mínimo 500 palabras, super verbose

2. **Prompts por Sección** (`sectionPrompts`):
   - Un prompt para cada sección/ruta única
   - Especifica la **ruta exacta** del archivo
   - Identifica la **sección exacta** del código
   - Describe **QUÉ cambiar, CÓMO cambiarlo, y POR QUÉ**
   - Incluye código ANTES y DESPUÉS cuando es relevante
   - Lista de cambios específicos

### En Base a Qué se Generan los Prompts
- **Mejoras del Agente 3**: Todas las mejoras generadas
- **Oportunidades con rutas**: Usa las rutas y secciones del Agente 2 para agrupar mejoras
- **Código actual**: Para poder referenciar código específico
- **Principio de claridad máxima**: Cada prompt debe ser extremadamente claro, sin ambigüedades

### Estructura del Output
```typescript
{
  prompt: "Prompt principal super detallado...",
  sectionPrompts: [
    {
      section: "Hero Section",
      route: "/demo/mala/page.tsx",
      prompt: "Prompt detallado para esta sección específica...",
      changes: ["Cambio 1", "Cambio 2", ...]
    },
    // ... más prompts por sección
  ]
}
```

---

## 🔄 Flujo Completo del Sistema

```
1. Usuario selecciona versión (mala/decente/perfecta)
   ↓
2. API Route lee datos hardcodeados y código fuente
   ↓
3. AGENTE 1: Analiza datos → Genera oportunidades basadas en métricas
   ↓
4. AGENTE 2: Analiza código → Genera oportunidades basadas en código
   ↓
5. AGENTE 3: Combina ambos → Genera mejoras específicas
   ↓
6. AGENTE 4: Crea prompts → Genera prompt principal + prompts por sección
   ↓
7. Dashboard muestra resultados
```

---

## 📊 Ajuste Dinámico de Recomendaciones

El sistema ajusta automáticamente el número de recomendaciones según la calificación:

| Calificación | Recomendaciones Agente 1 | Recomendaciones Agente 2 |
|-------------|-------------------------|-------------------------|
| < 30 (Muy Mala) | 12-15 | 8-12 |
| 30-50 (Mala) | 8-12 | 5-8 |
| 50-70 (Decente) | 5-8 | 3-5 |
| 70-90 (Buena) | 3-5 | 2-3 |
| > 90 (Excelente) | 1-3 | 1-2 |

**Lógica**: A menor calificación, más problemas hay, por lo que se necesitan más recomendaciones para cubrir todos los aspectos.

---

## 🎯 Características Clave

1. **Separación de responsabilidades**: Cada agente tiene un rol específico
2. **Trabajo en cadena**: Cada agente usa el output del anterior
3. **Ajuste dinámico**: Número de recomendaciones según calificación
4. **Especificidad**: El Agente 2 identifica rutas y secciones exactas
5. **Verbosity**: El Agente 4 genera prompts extremadamente detallados
6. **Organización por sección**: Prompts agrupados por sección para facilitar implementación

---

## 📝 Notas Técnicas

- **Datos hardcodeados**: Para el MVP, los datos vienen de `/lib/data/mock-data.ts`
- **Lectura de código**: Se usa `fs.readFileSync()` en el servidor (Next.js API route)
- **IA utilizada**: OpenAI GPT-4o-mini con `response_format: { type: "json_object" }`
- **Console.logs**: Cada agente registra su progreso en la consola del servidor
- **Tipos TypeScript**: Todo está tipado para garantizar consistencia

---

## 🚀 Uso del Sistema

1. El usuario selecciona una versión de web (mala/decente/perfecta)
2. El sistema calcula la calificación general
3. Los 4 agentes trabajan en secuencia
4. Se generan recomendaciones, mejoras y prompts
5. El usuario puede copiar los prompts para usar con otra IA

---

Este sistema permite un análisis completo y detallado de páginas web, desde datos hasta código, generando recomendaciones accionables y prompts listos para implementación.
