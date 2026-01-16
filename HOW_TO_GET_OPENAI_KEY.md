# 🔑 Cómo Obtener tu OpenAI API Key - Paso a Paso

## 📋 Requisitos Previos

- Una cuenta de email (Gmail, Outlook, etc.)
- Tarjeta de crédito o débito (para agregar créditos, aunque hay crédito gratuito inicial)

---

## ✅ PASO 1: Crear Cuenta en OpenAI

1. **Ve a la página de registro de OpenAI**:
   - Abre tu navegador
   - Visita: https://platform.openai.com/signup
   - O ve a: https://platform.openai.com/ y haz click en "Sign up"

2. **Regístrate**:
   - Puedes usar tu email
   - O usar tu cuenta de Google/Microsoft (más rápido)
   - Completa el formulario de registro
   - Verifica tu email si es necesario

3. **Inicia sesión**:
   - Una vez registrado, inicia sesión en: https://platform.openai.com/

---

## ✅ PASO 2: Agregar Método de Pago (Opcional pero Recomendado)

**Nota**: OpenAI ofrece crédito gratuito inicial ($5), pero para uso continuo necesitarás agregar un método de pago.

1. **Ve a Billing**:
   - En el menú lateral izquierdo, busca "Billing" o "Settings"
   - O ve directamente a: https://platform.openai.com/account/billing

2. **Agrega Payment Method**:
   - Click en "Add payment method"
   - Ingresa tu tarjeta de crédito o débito
   - Confirma los datos

**Importante**: 
- El crédito gratuito inicial suele ser suficiente para probar el proyecto
- Los costos son muy bajos (~$0.01-0.05 por análisis)
- Puedes establecer límites de gasto

---

## ✅ PASO 3: Crear API Key

1. **Ve a la sección de API Keys**:
   - En el menú lateral, busca "API keys"
   - O ve directamente a: https://platform.openai.com/api-keys
   - O desde el menú: Click en tu nombre/avatar → "View API keys"

2. **Crear nueva API Key**:
   - Click en el botón **"+ Create new secret key"** o **"Create new secret key"**
   - Aparecerá un modal/diálogo

3. **Nombrar tu API Key (Opcional)**:
   - Puedes darle un nombre como: "Web Analyzer Agent" o "Proyecto Local"
   - Esto te ayuda a identificar para qué la usas

4. **Copiar la API Key**:
   - **⚠️ MUY IMPORTANTE**: La key solo se muestra UNA VEZ
   - Copia la key inmediatamente (debería verse algo como: `sk-proj-...`)
   - Guárdala en un lugar seguro
   - **NO la compartas públicamente**

5. **Confirmar**:
   - Click en "Create secret key" o "Done"
   - La key aparecerá en tu lista (pero sin mostrar el valor completo por seguridad)

---

## ✅ PASO 4: Agregar la Key a tu Proyecto

1. **Crear archivo .env.local**:
   - En la raíz de tu proyecto (`/Users/madafanes/feature`)
   - Crea un archivo llamado `.env.local`
   - Puedes hacerlo desde la terminal:
     ```bash
     cd /Users/madafanes/feature
     touch .env.local
     ```
   - O crearlo manualmente desde tu editor

2. **Agregar la API Key**:
   - Abre el archivo `.env.local`
   - Agrega esta línea (reemplaza con tu key real):
     ```env
     OPENAI_API_KEY=sk-proj-tu-key-aqui
     ```
   - **Ejemplo real**:
     ```env
     OPENAI_API_KEY=sk-proj-abc123xyz789...
     ```
   - Guarda el archivo

3. **Verificar**:
   - El archivo `.env.local` está en `.gitignore` (no se subirá a Git)
   - No debe tener espacios alrededor del `=`
   - No debe tener comillas alrededor del valor

---

## ✅ PASO 5: Verificar que Funciona

1. **Reiniciar el servidor** (si está corriendo):
   - Presiona `Ctrl+C` en la terminal
   - Ejecuta de nuevo: `npm run dev`

2. **Probar la aplicación**:
   - Ve a http://localhost:3000
   - Ve al Dashboard
   - Click en "Analizar Sitio Web Demo"
   - Si funciona, verás los resultados después de 30-60 segundos
   - Si hay error, revisa la consola del navegador y la terminal

---

## 🐛 Solución de Problemas

### Error: "Invalid API Key"
- Verifica que copiaste la key completa (empieza con `sk-`)
- Verifica que no hay espacios extra
- Verifica que el archivo se llama `.env.local` (no `.env.local.txt`)
- Reinicia el servidor después de crear/modificar `.env.local`

### Error: "Insufficient quota"
- Agrega créditos a tu cuenta
- Ve a: https://platform.openai.com/account/billing
- Click en "Add credits" o "Add payment method"

### Error: "Rate limit exceeded"
- Has hecho demasiadas peticiones muy rápido
- Espera unos minutos y vuelve a intentar
- Considera usar un plan con mayor límite

### No veo la opción de crear API Key
- Asegúrate de estar en: https://platform.openai.com/api-keys
- Verifica que tu cuenta esté verificada
- Algunas cuentas nuevas pueden tener restricciones temporales

---

## 🔒 Seguridad

**⚠️ NUNCA**:
- ❌ Compartas tu API key públicamente
- ❌ La subas a GitHub/GitLab (está en .gitignore, pero verifica)
- ❌ La incluyas en screenshots o documentación pública
- ❌ La uses en código que compartas

**✅ SÍ**:
- ✅ Guárdala solo en `.env.local` (que está en .gitignore)
- ✅ Usa diferentes keys para diferentes proyectos
- ✅ Revoca keys que ya no uses
- ✅ Establece límites de gasto en tu cuenta

---

## 💰 Costos Aproximados

- **Análisis simple**: ~$0.01 - $0.03
- **Análisis completo** (con mejoras y prompt): ~$0.03 - $0.05
- **Crédito gratuito inicial**: $5 (suficiente para ~100-500 análisis)

Para ver tu uso:
- Ve a: https://platform.openai.com/usage

---

## 📝 Resumen Rápido

1. ✅ Ve a https://platform.openai.com/signup
2. ✅ Crea cuenta o inicia sesión
3. ✅ Ve a https://platform.openai.com/api-keys
4. ✅ Click en "Create new secret key"
5. ✅ Copia la key (solo se muestra una vez)
6. ✅ Crea `.env.local` en tu proyecto
7. ✅ Agrega: `OPENAI_API_KEY=sk-tu-key-aqui`
8. ✅ Reinicia el servidor
9. ✅ ¡Listo!

---

## 🎯 Checklist

- [ ] Cuenta de OpenAI creada
- [ ] Iniciado sesión en platform.openai.com
- [ ] API Key creada y copiada
- [ ] Archivo `.env.local` creado en el proyecto
- [ ] API Key agregada al archivo `.env.local`
- [ ] Servidor reiniciado
- [ ] Aplicación probada y funcionando

---

¡Listo! 🎉 Ya tienes tu API Key configurada.
