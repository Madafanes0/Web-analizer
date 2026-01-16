# 📋 Instrucciones de Configuración Paso a Paso

## 🎯 Objetivo
Configurar y ejecutar el Web Analyzer Agent desde cero.

---

## ✅ PASO 1: Verificar que tienes Node.js instalado

```bash
node --version
# Debería mostrar v18 o superior

npm --version
# Debería mostrar 9 o superior
```

Si no tienes Node.js, descárgalo de: https://nodejs.org/

---

## ✅ PASO 2: Instalar Dependencias

Desde la raíz del proyecto (`/Users/madafanes/feature`):

```bash
npm install
```

Esto instalará todas las dependencias necesarias:
- Next.js 14+
- React 18
- TypeScript
- Tailwind CSS
- Shadcn UI components
- OpenAI SDK
- Y más...

**Tiempo estimado**: 2-5 minutos

---

## ✅ PASO 3: Configurar API Key de OpenAI

### 3.1 Obtener API Key

1. Ve a https://platform.openai.com/
2. Crea una cuenta o inicia sesión
3. Ve a https://platform.openai.com/api-keys
4. Crea una nueva API key
5. **Copia la key** (solo se muestra una vez)

### 3.2 Crear archivo .env.local

En la raíz del proyecto, crea un archivo llamado `.env.local`:

```bash
# En la terminal, desde la raíz del proyecto:
touch .env.local
```

### 3.3 Agregar la API Key

Abre el archivo `.env.local` y agrega:

```env
OPENAI_API_KEY=sk-tu-api-key-aqui
```

**⚠️ IMPORTANTE**: 
- Reemplaza `sk-tu-api-key-aqui` con tu API key real
- No compartas este archivo (está en .gitignore)
- Necesitas créditos en tu cuenta de OpenAI

---

## ✅ PASO 4: Verificar Estructura del Proyecto

Asegúrate de que tienes esta estructura:

```
feature/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts
│   ├── dashboard/
│   │   └── page.tsx
│   ├── demo/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
├── lib/
│   ├── data/
│   │   └── mock-data.ts
│   ├── services/
│   │   └── ai-service.ts
│   ├── types/
│   │   └── index.ts
│   └── utils.ts
├── .env.local          ← Debes crear este archivo
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

---

## ✅ PASO 5: Ejecutar el Proyecto

### 5.1 Iniciar Servidor de Desarrollo

```bash
npm run dev
```

Deberías ver algo como:

```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
- Ready in 2.3s
```

### 5.2 Abrir en el Navegador

Abre tu navegador y ve a: **http://localhost:3000**

Deberías ver la página de inicio con dos botones:
- "Ir al Dashboard"
- "Ver Sitio Demo"

---

## ✅ PASO 6: Probar la Aplicación

### 6.1 Ver el Sitio Demo

1. Click en **"Ver Sitio Demo"**
2. Explora el sitio (tiene problemas intencionales para analizar)
3. Regresa a la página principal

### 6.2 Ejecutar Análisis

1. Click en **"Ir al Dashboard"**
2. Click en el botón **"Analizar Sitio Web Demo"**
3. Espera 30-60 segundos mientras la IA analiza
4. Explora los resultados:
   - **Resumen Ejecutivo**: Scores generales
   - **Oportunidades**: Problemas identificados
   - **Mejoras**: Soluciones propuestas
   - **Prompt Generado**: Prompt listo para usar

---

## 🐛 Solución de Problemas

### Error: "OPENAI_API_KEY is not defined"

**Solución**: 
- Verifica que el archivo `.env.local` existe
- Verifica que tiene el formato correcto: `OPENAI_API_KEY=sk-...`
- Reinicia el servidor (`Ctrl+C` y luego `npm run dev`)

### Error: "Module not found"

**Solución**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 3000 is already in use"

**Solución**:
```bash
# Usar otro puerto
PORT=3001 npm run dev
```

### Error de API de OpenAI

**Solución**:
- Verifica que tu API key es válida
- Verifica que tienes créditos en tu cuenta
- Verifica que no hay límites de rate en tu cuenta

---

## 📦 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run start        # Inicia servidor de producción

# Linting
npm run lint         # Ejecuta ESLint
```

---

## 🚀 Próximos Pasos

Una vez que todo funcione:

1. ✅ Explora el código en `/app/dashboard/page.tsx`
2. ✅ Revisa los datos hardcodeados en `/lib/data/mock-data.ts`
3. ✅ Modifica los prompts en `/lib/services/ai-service.ts`
4. ✅ Personaliza el sitio demo en `/app/demo/page.tsx`
5. ✅ Agrega más métricas o tipos de análisis

---

## 📝 Notas Importantes

- **Datos Hardcodeados**: El sistema usa datos simulados, no hace scraping real
- **Sitio Demo**: Está en `/app/demo/page.tsx` con problemas intencionales
- **Costo de API**: Cada análisis usa tokens de OpenAI (aprox. $0.01-0.05 por análisis)
- **Local Only**: Todo funciona localmente, sin base de datos

---

## ✅ Checklist Final

- [ ] Node.js instalado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Archivo `.env.local` creado con `OPENAI_API_KEY`
- [ ] Servidor ejecutándose (`npm run dev`)
- [ ] Página carga en http://localhost:3000
- [ ] Puedo ver el sitio demo
- [ ] Puedo ejecutar un análisis
- [ ] Veo resultados en el dashboard

---

¡Listo! 🎉 Tu Web Analyzer Agent está configurado y funcionando.
