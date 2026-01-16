# Web Analyzer Agent

Agente inteligente que analiza páginas web y genera recomendaciones de mejora usando IA.

## 🚀 Inicio Rápido

### Paso 1: Instalar Dependencias

```bash
npm install
```

### Paso 2: Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto con tu API key de OpenAI:

```env
OPENAI_API_KEY=tu_api_key_aqui
```

**Nota**: Necesitas una cuenta de OpenAI y una API key. Puedes obtenerla en https://platform.openai.com/api-keys

### Paso 3: Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Paso 4: Usar la Aplicación

1. Desde la página principal, haz click en **"Ir al Dashboard"**
2. En el dashboard, haz click en **"Analizar Sitio Web Demo"**
3. Espera a que la IA analice los datos (puede tomar 30-60 segundos)
4. Explora los resultados en las diferentes tabs:
   - **Oportunidades**: Áreas de mejora identificadas
   - **Mejoras**: Soluciones específicas propuestas
   - **Prompt Generado**: Prompt listo para usar con otra IA

## 📁 Estructura del Proyecto

```
/
├── app/
│   ├── api/
│   │   └── analyze/          # API route para análisis
│   ├── dashboard/            # Dashboard principal
│   ├── demo/                 # Sitio web demo para analizar
│   └── page.tsx              # Página de inicio
├── components/
│   └── ui/                   # Componentes Shadcn UI
├── lib/
│   ├── data/
│   │   └── mock-data.ts      # Datos hardcodeados para MVP
│   ├── services/
│   │   └── ai-service.ts    # Servicio de integración con OpenAI
│   ├── types/
│   │   └── index.ts          # Tipos TypeScript
│   └── utils.ts              # Utilidades
└── package.json
```

## 🎯 Características

- ✅ **Análisis Completo**: Analiza performance, UX, SEO, accesibilidad y conversión
- ✅ **IA Integrada**: Usa OpenAI GPT-4o-mini para análisis inteligente
- ✅ **Identificación de Oportunidades**: Encuentra áreas de mejora específicas
- ✅ **Generación de Mejoras**: Propone soluciones con código de ejemplo
- ✅ **Prompt Builder**: Crea prompts listos para implementación
- ✅ **Sitio Demo**: Incluye sitio web con problemas intencionales
- ✅ **Datos Hardcodeados**: MVP funcional sin necesidad de scraping

## 🔧 Tecnologías

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Shadcn UI**
- **OpenAI API**

## 📊 Métricas Analizadas

- **Performance**: LCP, FID, CLS, tiempo de carga
- **UX**: Tasa de rebote, tiempo en página, scroll depth
- **SEO**: Meta tags, estructura de headings, alt text
- **Accesibilidad**: Contraste, ARIA labels, navegación por teclado
- **Conversión**: Tasa de completitud de formularios, clicks en CTAs

## 🚀 Deployment en Vercel

1. Conecta tu repositorio a Vercel
2. Agrega la variable de entorno `OPENAI_API_KEY` en la configuración de Vercel
3. Deploy automático en cada push

## 📝 Notas del MVP

- Los datos son **hardcodeados** (no hay web scraping real)
- El sitio demo está en `/demo` dentro del mismo repositorio
- Todo funciona **localmente** sin base de datos
- La única conexión externa es a la **API de OpenAI**
