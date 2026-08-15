# Diseño: Automatización de Marketing con Agentes y Ventas 24/7

**Fecha:** 15 de Agosto de 2026
**Empresa:** 360 IA Software Solutions
**Estado:** Aprobado por usuario

---

## 1. Objetivo

Crear un sistema de marketing automatizado que genere contenido, capture leads, los califique, responda por WhatsApp y publique en redes sociales, para vender los 3 productos (360CollectPlus, EduCore AI 360, Stock360 AI) a empresas en Latinoamérica, con presupuesto $0 mensual.

---

## 2. Arquitectura General

```
┌─────────────────────────────────────────────────────────────┐
│                     CLOUD (Railway) 24/7                     │
│                                                             │
│  ┌──────────────┐    ┌──────────────────────────────────┐   │
│  │   n8n        │    │  Landing Page (GitHub Pages)      │   │
│  │  Automatiz.  │    │  + Formulario + Chatbot widget    │   │
│  └──────┬───────┘    └──────────────┬───────────────────┘   │
│         │                           │                        │
│         │  webhooks                 │  form submit           │
│         ▼                           ▼                        │
│  ┌────────────────────────────────────────────┐              │
│  │           Flujo Central de Leads           │              │
│  │  Captura → Notifica → Califica → Responde  │              │
│  └────────────────────────────────────────────┘              │
└─────────────────────────────────────────────────────────────┘

LOCAL (PC del operador) → opencode con agentes de marketing
```

**Componentes:**
1. **n8n en Railway** - Orquestador 24/7 (gratis, corre en la nube)
2. **Landing page** - Webhook en formulario + widget de WhatsApp
3. **Agentes opencode** - Generan contenido, buscan clientes, califican leads, escriben propuestas
4. **WhatsApp - Evolution API** (canal principal) con bot de IA
5. **LinkedIn** - Publicación automática de contenido generado

---

## 3. Agentes opencode

Ubicación: `C:\Proyectos\Marketing\.opencode\agent\`

| Agente | Función | Cuándo usarlo |
|--------|---------|---------------|
| **contenido-social** | Genera posts listos para publicar (LinkedIn, IG, TikTok, FB) por producto y por semana | Cada lunes con el calendario |
| **busca-clientes** | Busca en Google/LinkedIn empresas objetivo (financieras, educativas, retail) en LatAm y arma la lista `lista-empresas.csv` con contactos, emails y teléfonos | Semanal, 10-20 nuevas por sesión |
| **califica-leads** | Analiza los leads capturados y los clasifica: Caliente/Tibio/Frío + qué responder | Cuando llegue un lead del webhook |
| **propuestas** | Escribe propuestas comerciales personalizadas con precios y ROI | Cuando un lead pida precio |
| **seguimiento-email** | Redacta emails de seguimiento para leads que no responden | Semanal |
| **analista-metricas** | Revisa el dashboard (emails, demos, clientes) y recomienda ajustes | Cada viernes |

**Regla:** Los agentes generan contenido/análisis; n8n publica y responde automáticamente cuando es posible. El operador revisa y aprueba publicaciones en redes que requieren aprobación (IG/TikTok/FB).

### 3.1 Detalle: busca-clientes
- Recibe producto objetivo y país/industria
- Investiga empresas con datos de contacto
- Llena `prospeccion/lista-empresas.csv` (estructura ya existe)
- Marca estado como "Prospección"

### 3.2 Detalle: califica-leads
- Entrada: lead del webhook (nombre, empresa, producto, mensaje)
- Clasificación: Caliente (pide precio/demo), Tibio (pide info), Frío (solo curioso)
- Recomendación de respuesta para el operador

---

## 4. Flujos de n8n

**Workflow 1 - Captura de Leads (webhook):**
```
Landing page formulario → webhook n8n → guarda lead en Google Sheets
→ notifica a WhatsApp (Evolution API) → responde al lead con confirmación
→ clasifica lead (caliente/tibio) y agenda recordatorio de seguimiento
```

**Workflow 2 - Publicación LinkedIn (semanal):**
```
Cron lunes 9:00 AM → toma contenido de carpeta `contenido/posts/`
→ publica en LinkedIn empresa automáticamente
→ guarda registro en Google Sheets
```

**Workflow 3 - WhatsApp Auto-Responder:**
```
Mensaje entrante Evolution API → webhook n8n → bot con IA (Groq)
→ responde con info de productos → detecta intención de compra
→ agenda demo → notifica al equipo
```
Reutiliza la lógica de `whatsapp-ai-agent.json` existente en stock360-ai.

**Workflow 4 - Prospección Outbound:**
```
Cron diario → lee próximos contactos de lista-empresas.csv (estado=Prospección)
→ envía email de introducción → espera 4 días → seguimiento → marca estado
```

**Workflow 5 - Reporte Semanal:**
```
Cron viernes 5 PM → resume leads, demos, emails, publicaciones → envía por WhatsApp
```

---

## 5. Landing Page + Sitio Web

1. **Formulario conectado a n8n:** Los datos van al webhook de n8n al enviar. Sin backend propio.
2. **Widget de WhatsApp flotante:** Botón verde fijo abajo a la derecha que abre conversación con bot "Aria".
3. **Botón "Solicitar demo"** abre chat de WhatsApp directamente en móvil además del formulario.
4. **Página de agradecimiento** tras enviar el formulario: "Te contactaremos en menos de 24 horas".
5. Sitio permanece en GitHub Pages (gratis). Solo apunta el formulario y el widget al webhook de n8n en Railway.

---

## 6. Experiencia de Usuario (generar necesidad)

**Landing Page:**
1. **Calculadoras de ROI interactivas** por producto (recuperación de cartera, retención de alumnos, ventas fuera de horario).
2. **Beneficios antes que características** - "Qué ganas" primero, con cifras y plazos.
3. **Testimonios con datos** - antes → después con diseño tipo dashboard.
4. **Prueba social** - contador de empresas que ya usan los productos + "Ver caso real".
5. **Cierre por urgencia** - ofertas de implementación por tiempo limitado.

**Bot de WhatsApp (Aria):**
6. **Flujo guiado que crea necesidad:** pregunta el problema, muestra el dolor con datos, presenta la solución, pide demo si detecta interés.
7. **Mensajes de valor por producto** - venden resultados, no features.

---

## 7. Seguridad

| Riesgo | Mitigación |
|--------|------------|
| n8n expuesto públicamente | `N8N_BASIC_AUTH` obligatorio, URL con token aleatorio, panel no expuesto en dominio público |
| Webhooks falsos / spam | Firma HMAC (secreto compartido), validación de firma en webhook, rate limit por IP |
| Robo de API keys | Solo en variables de entorno de Railway y `.env` local con `.gitignore`; nunca en código ni git |
| Evolution API abierta | API key propia de Evolution, webhook n8n solo con token, números desconocidos en cuarentena |
| Abuso del bot IA (costo Groq) | Rate limit por número, lista negra, límite diario de costo |
| XSS landing page | Sitio 100% estático, sin reflejo de inputs en HTML, inputs sanitizados |
| Origen GitHub Pages | CORS restringido en webhooks: solo `https://tu-dominio` |

**Regla de oro:** Claves en Railway (nube) y `.env` local. Nunca en archivos subidos a GitHub público.

---

## 8. Stack Tecnológico

| Herramienta | Uso | Costo |
|-------------|-----|-------|
| n8n (self-hosted en Railway) | Automatización | $0 |
| GitHub Pages | Landing page | $0 |
| Evolution API | WhatsApp (canal principal) | $0 (existente) |
| Twilio | WhatsApp respaldo | $0 (gratuita existente) |
| Groq API | IA para bot y contenido | $0-5 |
| LinkedIn API | Publicación automática | $0 |
| Google Sheets | Almacenamiento de leads | $0 |
| opencode | Agentes de marketing | $0 |

**Reutilización:** Workflows n8n de stock360-ai (whatsapp-ai-agent.json, messenger-ai-agent.json), logica de intención de compra del backend de Stock360, credenciales Evolution API del proyecto Chatbot de Twilio.

---

## 9. Alcance Fuera del Diseño (Fase 2 opcional)

- Publicación automática en Instagram/TikTok/Facebook (requiere aprobación de APIs de Meta/TikTok)
- Paneles de análisis avanzados
- CRM completo
- Ads pagados

---

*Documento de diseño aprobado por el usuario el 15 de Agosto de 2026.*
