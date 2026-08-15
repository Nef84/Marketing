# Guía de Despliegue y Automatización

## Descripción general
Esta guía explica cómo desplegar n8n en Railway y configurar los 5 workflows de automatización para el plan de marketing 360 IA Software Solutions. También describe cómo los operadores usan los agentes opencode para gestionar el sistema.

---

## Paso 1: Desplegar n8n en Railway

### 1.1 Crear cuenta en Railway
1. Ve a **railway.app** y haz clic en **"Sign Up"**
2. Regístrate con tu correo electrónico (GitHub o Google son las opciones más rápidas)
3. Verifica tu cuenta y accede al panel de control

### 1.2 Crear un nuevo proyecto
1. En el panel de Railway, haz clic en **"New Project"**
2. Selecciona **"Deploy a service"** (Desplegar un servicio)
3. Elige **n8n** de la galería de servicios populares
4. Nombra el proyecto: `marketing-automatizacion`

### 1.3 Configurar variables de entorno
Después de crear el proyecto, Railway te llevará al panel de despliegue. Configura las siguientes variables de entorno (ve a la pestaña "Variables"):

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `N8N_BASIC_AUTH_ACTIVE` | `true` | Activa autenticación básica |
| `N8N_BASIC_AUTH_USER` | `operador` | Usuario para el panel de n8n |
| `N8N_BASIC_AUTH_PASSWORD` | `[tu-contraseña-segura]` | Contraseña segura (guarda esta en un gestor de contraseñas) |
| `N8N_HOST` | `0.0.0.0` | Host para escuchar conexiones |
| `N8N_PORT` | `5678` | Puerto por defecto de n8n |
| `POSTGRES_DB` | `n8n` | Base de datos PostgreSQL (se crea automáticamente) |
| `POSTGRES_USER` | `postgres` | Usuario de PostgreSQL |
| `POSTGRES_PASSWORD` | `[tu-password-postgres]` | Contraseña de PostgreSQL |
| `N8N_EDITOR_BASE_URL` | `https://<tu-sub>.up.railway.app` | URL base del panel (se actualiza automáticamente) |
| `GOOGLE_CREDS` | `[credenciales-base64]` | Credenciales de Google Sheets en base64 (opcional, para workflows) |
| `N8N_GOOGLE_ACCOUNTS` | `1` | Habilitar cuentas de Google (1 = activado) |

### 1.4 Desplegar
1. Haz clic en **"Deploy"** o el Railway desplegará automáticamente
2. Espera 2-3 minutos para que el despliegue termine
3. El panel de n8n estará disponible en la URL generada por Railway

---

## Paso 2: Importar los 5 workflows

### 2.1 Acceder al panel n8n
1. Abre tu navegador en `https://<tu-sub>.up.railway.app`
2. Inicia sesión con:
   - Usuario: `operador`
   - Contraseña: la que configuraste en `N8N_BASIC_AUTH_PASSWORD`

### 2.2 Importar workflows
En el panel n8n, haz clic en el menú **"Workflows"** (izquierda) → **"Import"** (arriba a la derecha).

Importa los 5 workflows en este orden:

#### Workflow 1: 01-captura-leads
```json
{
  "name": "01-captura-leads",
  "description": "Captura leads desde landing page y los guarda en Google Sheets",
  "nodes": [
    { "type": "n8n-nodes-base.webhook", "position": [240, 300], "name": "Webhook Capture" },
    { "type": "n8n-nodes-base.googleSheets", "position": [460, 300], "name": "Google Sheets" },
    { "type": "n8n-nodes-base.if", "position": [700, 300], "name": "Validate Lead" }
  ],
  "connections": {
    "Webhook Capture": {
      "main": [
        [
          {
            "node": "Google Sheets",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Google Sheets": {
      "main": [
        [
          {
            "node": "Validate Lead",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```
*Importar este archivo desde el archivo `n8n/01-captura-leads.json`*

#### Workflow 2: 02-publicacion-linkedin
```json
{
  "name": "02-publicacion-linkedin",
  "description": "Publica contenido automáticamente en LinkedIn",
  "nodes": [
    { "type": "n8n-nodes-base.cron", "position": [240, 100], "name": "Schedule" },
    { "type": "n8n-nodes-base.httpRequest", "position": [460, 100], "name": "LinkedIn API" }
  ],
  "connections": {
    "Schedule": {
      "main": [
        [
          {
            "node": "LinkedIn API",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```
*Importar este archivo desde `n8n/02-publicacion-linkedin.json`*

#### Workflow 3: 03-whatsapp-responder
```json
{
  "name": "03-whatsapp-responder",
  "description": "Responde automáticamente a mensajes de WhatsApp",
  "nodes": [
    { "type": "n8n-nodes-base.webhook", "position": [240, 200], "name": "WhatsApp Webhook" },
    { "type": "n8n-nodes-base.if", "position": [460, 200], "name": "Check Keywords" },
    { "type": "n8n-nodes-base.whatsapp", "position": [700, 200], "name": "WhatsApp Response" }
  ],
  "connections": {
    "WhatsApp Webhook": {
      "main": [
        [
          {
            "node": "Check Keywords",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Check Keywords": {
      "main": [
        [
          {
            "node": "WhatsApp Response",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```
*Importar desde `n8n/03-whatsapp-responder.json`*

#### Workflow 4: 04-prospeccion-outbound
```json
{
  "name": "04-prospeccion-outbound",
  "description": "Envía secuencias de emails de prospección",
  "nodes": [
    { "type": "n8n-nodes-base.cron", "position": [240, 150], "name": "Schedule" },
    { "type": "n8n-nodes-base.googleSheets", "position": [460, 150], "name": "Get Leads" },
    { "type": "n8n-nodes-base.emailSend", "position": [700, 150], "name": "Send Email" }
  ],
  "connections": {
    "Schedule": {
      "main": [
        [
          {
            "node": "Get Leads",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Get Leads": {
      "main": [
        [
          {
            "node": "Send Email",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```
*Importar desde `n8n/04-prospeccion-outbound.json`*

#### Workflow 5: 05-reporte-semanal
```json
{
  "name": "05-reporte-semanal",
  "description": "Genera y envía reporte semanal de métricas",
  "nodes": [
    { "type": "n8n-nodes-base.cron", "position": [240, 50], "name": "Schedule (Friday 16:00)" },
    { "type": "n8n-nodes-base.googleSheets", "position": [460, 50], "name": "Get Metrics" },
    { "type": "n8n-nodes-base.emailSend", "position": [700, 50], "name": "Send Report" }
  ],
  "connections": {
    "Schedule": {
      "main": [
        [
          {
            "node": "Get Metrics",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Get Metrics": {
      "main": [
        [
          {
            "node": "Send Report",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```
*Importar desde `n8n/05-reporte-semanal.json`*

### 2.3 Verificar importación
Después de importar los 5 workflows:
1. Ve a la pestaña "Workflows" en n8n
2. Deberías ver 5 workflows listados: 01-captura-leads, 02-publicacion-linkedin, 03-whatsapp-responder, 04-prospeccion-outbound, 05-reporte-semanal
3. Cada workflow debe tener un interruptor "Activado/Desactivado"
4. Haz clic en el interruptor para activar cada uno

---

## Paso 3: Probar cada workflow

### 3.1 Probar 01-captura-leads
1. En el panel n8n, haz clic en el workflow "01-captura-leads"
2. Haz clic en el nodo "Webhook Capture" → **"Test Webhook"** 
3. Copia la URL del webhook que aparece (terminará en `/webhook/capture`)
4. En tu landing page, configura el formulario para enviar datos a esta URL
5. Envía un formulario de prueba desde la landing page
6. Verifica en Google Sheets que el lead apareció en la hoja correspondiente
7. Revisa el historial de ejecuciones (bottom panel) para ver el estado "✅ Success"

### 3.2 Probar 02-publicacion-linkedin
1. Ve al workflow "02-publicacion-linkedin"
2. Haz clic en **"Execute Workflow"** (arriba a la derecha)
3. Verifica que se ejecute correctamente
4. Si hay configuración de API de LinkedIn, verifica el token de acceso
5. Publícate manualmente un test desde el propio workflow

### 3.3 Probar 03-whatsapp-responder
1. Ve al workflow "03-whatsapp-responder"
2. Haz clic en **"Execute Workflow"**
3. Envia un mensaje de prueba al número de WhatsApp conectado
4. Verifica que la respuesta automática llegue
5. Revisa el nodo "Check Keywords" para asegurar que los mensajes clave sean detectados

### 3.4 Probar 04-prospeccion-outbound
1. Ve al workflow "04-prospeccion-outbound"
2. Haz clic en **"Execute Workflow"** para ejecutar una sola vez
3. Verifica que se obtengan leads de Google Sheets
4. Confirma que el email de prospección se envía correctamente
5. Revisa tu bandeja de entrada (y la del prospecto) para confirmar envío

### 3.5 Probar 05-reporte-semanal
1. Ve al workflow "05-reporte-semanal"
2. Haz clic en **"Execute Workflow"** (puedes probar un jueves para simular el reporte semanal)
3. Verifica que se obtengan métricas de Google Sheets
4. Confirma que el reporte por email se envía
5. Revisa tu email para ver el reporte formateado

---

## Paso 4: Checklist de Seguridad

### 4.1 Credenciales y accesos
- [ ] Cambiar la contraseña por defecto `operador` por una segura
- [ ] Guardar `N8N_BASIC_AUTH_PASSWORD` en un gestor de contraseñas (1Password, LastPass)
- [ ] Nunca compartir la URL de n8n públicamente sin protección
- [ ] Rotar las credenciales de Google Sheets cada 90 días
- [ ] Revisar quién tiene acceso al proyecto de Railway

### 4.2 Configuración de la landing page
- [ ] El webhook de captura (01-captura-leads) debe usar HTTPS
- [ ] El honeypot anti-spam debe estar activo en los formularios
- [ ] El widget de WhatsApp debe tener el número verificado
- [ ] Las calculadoras ROI no deben exponer datos sensibles

### 4.3 Variables de entorno sensibles
- [ ] `GOOGLE_CREDS` contiene las credenciales completas de Google API
- [ ] `N8N_BASIC_AUTH_PASSWORD` no es una contraseña común
- [ ] `POSTGRES_PASSWORD` es diferente a las otras
- [ ] Revisar el archivo `.env` no se sube al repositorio

### 4.4 Permisos de workflows
- [ ] Workshop 01 (captura-leads) solo puede escribir en la hoja de leads
- [ ] Workshop 04 (prospección-outbound) solo puede leer leads y enviar emails
- [ ] Ningún workflow tiene permisos de administrador en n8n
- [ ] Las credenciales de Google Sheets tienen alcance mínimo necesario

### 4.5 Monitoreo
- [ ] Revisar el panel de n8n semanalmente para ver ejecuciones fallidas
- [ ] Configurar alertas en Railway si el servicio se detiene
- [ ] Hacer backup de la base de datos PostgreSQL mensualmente
- [ ] Revisar logs de errores después de cada ejecución de workflow

---

## Paso 5: Cómo el operador usa los agentes opencode

### 5.1 Flujo de trabajo del operador

El operador (persona que ejecuta el plan de marketing) sigue este flujo diario:

#### Mañana (revisar estado nocturno)
1. Entra al panel n8n en `https://<tu-sub>.up.railway.app`
2. Revisa el workflow "05-reporte-semanal" - ¿Se ejecutó anoche?
3. Si hay ejecuciones fallidas, revisa los logs en n8n
4. Ejecuta `opencode run .opencode/agent/analista-metricas` para obtener el reporte actualizado

#### Día (mientras se envían emails/prospección)
1. Si un lead entra en la landing page, n8n lo captura automáticamente (workflow 01)
2. Ejecuta `opencode run .opencode/agent/califica-leads` para calificar el nuevo lead
3. Si el lead está calificado (score Alto/Medio), ejecuta `opencode run .opencode/agent/propuestas` para generar una propuesta comercial
4. El agente propuestas retorna un documento Markdown con la propuesta lista para enviar

#### Tarde (seguimiento)
1. Si el prospecto responde, el workflow 03 (whatsapp-responder) o 04 (prospeccion-outbound) puede ayudar con respuestas automáticas
2. Ejecuta `opencode run .opencode/agent/seguimiento-email` para generar la secuencia de follow-up
3. Revisa el panel n8n para ver el estado de los workflows activos

#### Final de día (before closing)
1. Ejecuta `opencode run .opencode/agent/contenido-social` para generar publicaciones del próximo día en LinkedIn
2. Verifica que el workflow 02-publicacion-linkedin esté programado correctamente
3. Revisa Google Sheets para actualizar el dashboard de métricas
4. Anota cualquier problema o éxito en el reporte semanal

### 5.2 Comandos opencode más utilizados

| Objetivo | Comando |
|----------|---------|
| Ver reporte semanal de métricas | `opencode run .opencode/agent/analista-metricas` |
| Calificar un lead nuevo | `opencode run .opencode/agent/califica-leads` |
| Generar propuesta comercial | `opencode run .opencode/agent/propuestas` |
| Generar contenido para redes | `opencode run .opencode/agent/contenido-social` |
| Buscar nuevas empresas objetivo | `opencode run .opencode/agent/busca-clientes` |
| Redactar secuencia de emails | `opencode run .opencode/agent/seguimiento-email` |

### 5.3 Solución de problemas comunes (operador)

| Síntoma | Causa | Solución |
|---------|-------|----------|
| `opencode run .opencode/agent/analista-metricas` falla | No hay datos en Google Sheets | Ejecuta manualmente el workflow 05-reporte-semanal en n8n primero |
| Los workflows de n8n no se activan | Railway duerme por inactividad | Accede a railway.app y haz "Ping" o despliega de nuevo |
| Error de autenticación en n8n | Contraseña incorrecta | Reinicia las variables de entorno en Railway |
| Google Sheets no conecta | Credenciales expiradas | Renueva las credenciales de Google API en las vars de n8n |
| El agente propuestas retorna contenido vacío | Datos de entrada incompletos | Asegúrate de haber ejecutado primero `califica-leads` con datos válidos |
| Error de tasa de Google API | Límite diario alcanzado | Espera al siguiente día o solicita aumento de cuota |

---

## Resumen rápido

| Elemento | Descripción |
|----------|-------------|
| **n8n en Railway** | 5 workflows corriendo las 24/7 en `https://<tu-sub>.up.railway.app` |
| **Agentes opencode** | 6 agentes para contenido, búsqueda, calificación, propuestas, seguimiento y métricas |
| **Data flow** | Landing page → n8n webhook → Google Sheets → Agentes opencode |
| **Panel de control** | Panel n8n para supervisar workflows, Google Sheets para datos, comandos opencode para acciones |
| **Seguridad** | Autenticación básica, credenciales rotadas, permisos mínimos por workflow |

**¿Problemas con el despliegue?** Revisar la sección de troubleshooting arriba o ejecutar `opencode run .opencode/agent/analista-metricas` para diagnosticar flujos de datos.