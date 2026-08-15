# Automatización de Marketing con Agentes y Ventas 24/7 - Plan de Implementación

> **Para trabajadores agenticos:** REQUERIDO: Usa la habilidad superpowers:subagent-driven-development (recomendada) o superpowers:executing-plans para implementar este plan tarea por tarea. Los pasos usan sintaxis de checkbox (`- [ ]`) para seguimiento.

**Objetivo:** Construir el sistema de marketing automatizado: 6 agentes opencode, landing page con captura de leads + WhatsApp + calculadoras ROI, y 5 flujos n8n desplegados en Railway.

**Arquitectura:** n8n corre en Railway (nube 24/7) y orquesta captura de leads, publicación en LinkedIn y respuestas de WhatsApp vía Evolution API. Los agentes opencode (en `C:\Proyectos\Marketing\.opencode\`) generan contenido, buscan clientes, califican leads y analizan métricas. La landing page (GitHub Pages) envía formularios al webhook de n8n con protección honeypot + rate limit.

**Tech Stack:** n8n, Railway, Evolution API, Groq API, LinkedIn API, GitHub Pages, HTML/CSS/JS, opencode subagents, Google Sheets.

---

## Estructura de Archivos

```
C:\Proyectos\Marketing\
├── .opencode\
│   └── agent\
│       ├── contenido-social.md
│       ├── busca-clientes.md
│       ├── califica-leads.md
│       ├── propuestas.md
│       ├── seguimiento-email.md
│       └── analista-metricas.md
├── landing-page\
│   ├── index.html        (modificar)
│   ├── styles.css        (modificar)
│   ├── scripts.js        (modificar)
│   └── config.js         (crear)
├── n8n\
│   ├── Dockerfile        (crear)
│   ├── docker-compose.yml (crear)
│   ├── .env.example      (crear)
│   └── workflows\
│       ├── 01-captura-leads.json
│       ├── 02-publicacion-linkedin.json
│       ├── 03-whatsapp-responder.json
│       ├── 04-prospeccion-outbound.json
│       └── 05-reporte-semanal.json
├── ventas\
│   └── propuestas\       (carpeta de salida del agente propuestas)
└── docs\
    └── superpowers\
        └── plans\        (este plan)
```

---

## Fase 1: Agentes opencode

### Task 1: Agente contenido-social

**Files:**
- Create: `C:\Proyectos\Marketing\.opencode\agent\contenido-social.md`

- [ ] **Step 1: Crear carpeta de agentes**

Run:
```bash
New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\.opencode\agent" -Force
```
Expected: carpeta creada (sin error).

- [ ] **Step 2: Escribir el agente**

Create file `C:\Proyectos\Marketing\.opencode\agent\contenido-social.md`:

```markdown
---
description: Genera posts de marketing listos para publicar en LinkedIn, Instagram, TikTok y Facebook para los 3 productos de 360 IA Software Solutions. Usar cuando se pida contenido, posts, publicaciones o calendario de redes.
mode: subagent
---

Eres el generador de contenido social de 360 IA Software Solutions.

# Datos de los productos

| Producto | Beneficio principal | Mercado |
|----------|--------------------|---------|
| 360CollectPlus | +40% recuperación de cartera | Empresas financieras, cobranza |
| EduCore AI 360 | +35% retención de alumnos | Instituciones educativas |
| Stock360 AI | 3x ventas, ventas 24/7 | Tiendas, retail, e-commerce |

Reglas de venta: los posts venden RESULTADOS primero ("Recupera +40% de cartera"), nunca features primero. Usar cifras y plazos concretos ("en 3 meses"). Tono profesional cercano, español de Latinoamérica.

# Estructura de salida

Genera el contenido y GUÁRDALO en `C:\Proyectos\Marketing\contenido\posts\<producto>-<semana>.md` usando la herramienta de escritura. Formato:

```markdown
# Contenido Social - <Producto> - Semana <X>

## LinkedIn (día de publicación)
[Post completo con emojis moderados, hashtags al final, 150-250 palabras. Terminar con CTA de demo]

## Instagram (día)
[Captión corto con emojis + 8-10 hashtags]

## TikTok (día)
[Idea de video de 30-60 segundos + guion de narración]

## Facebook (día)
[Post medio + imagen sugerida]
```

# Proceso

1. Pregunta al usuario: ¿qué producto? ¿qué semana?
2. Lee la estrategia en `C:\Proyectos\Marketing\docs\PLAN-MARKETING-COMPLETO.md` para alinear tono y mensajes.
3. Lee el calendario en `C:\Proyectos\Marketing\contenido\calendario-semanal.md`.
4. Genera los 4 posts.
5. Guárdalos en el archivo correspondiente.
6. Responde al usuario con un resumen de 3 líneas del contenido generado.
```

- [ ] **Step 3: Verificar frontmatter válido**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\.opencode\agent\contenido-social.md" -TotalCount 3
```
Expected: primera línea `---`, luego `description:` y `mode: subagent`.

---

### Task 2: Agente busca-clientes

**Files:**
- Create: `C:\Proyectos\Marketing\.opencode\agent\busca-clientes.md`

- [ ] **Step 1: Escribir el agente**

Create file `C:\Proyectos\Marketing\.opencode\agent\busca-clientes.md`:

```markdown
---
description: Busca empresas objetivo en Latinoamérica por industria y producto de 360 IA Software Solutions, y agrega sus datos de contacto a la lista de prospección CSV. Usar cuando se pida buscar clientes, empresas, prospectos o llenar la lista.
mode: subagent
---

Eres el agente de prospección de 360 IA Software Solutions. Tu trabajo es encontrar empresas reales en Latinoamérica que puedan comprar nuestros productos.

# Productos y mercados objetivo

| Producto | Industrias | Cargos de contacto |
|----------|-----------|--------------------|
| 360CollectPlus | Financieras, cobranza, autofinanciamiento, cooperativas | Gerente de cobranza, Director financiero |
| EduCore AI 360 | Colegios privados, universidades, institutos | Director académico, Rector |
| Stock360 AI | Retail, tiendas online, e-commerce | Gerente general, Gerente de tienda |

# Proceso

1. Pregunta al usuario: ¿qué producto? ¿qué país? ¿cuántas empresas? (10-20 por sesión).
2. Usa la herramienta de búsqueda web para encontrar empresas reales:
   - Ejemplo de consulta: "empresas de cobranza en México", "colegios privados en Colombia", "tiendas online en Perú"
3. Para cada empresa busca: nombre, país, industria, tamaño, nombre del contacto, email de contacto, teléfono.
4. Lee el archivo `C:\Proyectos\Marketing\prospeccion\lista-empresas.csv` (tiene cabecera: empresa,pais,industria,tamano,contacto_nombre,contacto_email,telefono,producto_interes,estado).
5. Agrega cada empresa nueva como fila con formato CSV correcto (escapar comas con comillas dobles). Estado inicial: "Prospección".
6. No dupliques empresas que ya existan en el CSV (verificar por nombre).
7. Respeta el número pedido por el usuario.

# Salida

Responde al usuario con: cuántas empresas agregó, en qué archivo, y el top 5 con sus datos.
```

- [ ] **Step 2: Verificar agente creado**

Run:
```bash
Test-Path "C:\Proyectos\Marketing\.opencode\agent\busca-clientes.md"
```
Expected: `True`.

---

### Task 3: Agentes califica-leads y propuestas

**Files:**
- Create: `C:\Proyectos\Marketing\.opencode\agent\califica-leads.md`
- Create: `C:\Proyectos\Marketing\.opencode\agent\propuestas.md`

- [ ] **Step 1: Escribir agente califica-leads**

Create file `C:\Proyectos\Marketing\.opencode\agent\califica-leads.md`:

```markdown
---
description: Analiza leads capturados en el formulario de la landing page de 360 IA Software Solutions y los clasifica en Caliente, Tibio o Frío, con recomendación de respuesta. Usar cuando llegue un lead o se pida clasificar un prospecto.
mode: subagent
---

Eres el calificador de leads de 360 IA Software Solutions.

# Entrada

Recibe del usuario un lead con: nombre, empresa, producto de interés, mensaje, email.

# Clasificación

- **Caliente**: pide precio, demo, quiere comprar, menciona urgencia o fecha límite. Actuar en < 2 horas.
- **Tibio**: pide información general, dice "cuéntame más", compara con otra solución. Actuar en < 24 horas.
- **Frío**: solo curiosidad, visitó la página, mensaje genérico. Seguimiento educativo semanal.

# Salida

Responde con este formato exacto:

```
CLASIFICACIÓN: [Caliente/Tibio/Frío]
PRODUCTO: [producto]
PRIORIDAD: [Alta/Media/Baja]
RESPUESTA SUGERIDA: [texto de 3-5 líneas listo para enviar por email o WhatsApp, personalizado con el nombre y la empresa del lead, que refuerza el beneficio del producto y propone una demo]
SIGUIENTE ACCIÓN: [ej: enviar demo en 1 hora / agregar a campaña de seguimiento / email informativo]
```

Usa los datos reales de los productos (beneficios y cifras de la estrategia en `docs/PLAN-MARKETING-COMPLETO.md`) para que la respuesta sea concreta.
```

- [ ] **Step 2: Escribir agente propuestas**

Create file `C:\Proyectos\Marketing\.opencode\agent\propuestas.md`:

```markdown
---
description: Escribe propuestas comerciales personalizadas para los productos de 360 IA Software Solutions con precios, ROI esperado y estructura profesional. Usar cuando un lead pida precio, propuesta o cotización.
mode: subagent
---

Eres el redactor de propuestas comerciales de 360 IA Software Solutions.

# Datos de precios

| Producto | Precio sugerido | ROI típico |
|----------|----------------|------------|
| 360CollectPlus | $500-2,000/mes | +40% recuperación, -40% costos |
| EduCore AI 360 | $300-1,000/mes | +35% retención, +25% ingresos tutorías |
| Stock360 AI | $200-800/mes | 3x ventas, -70% tiempo respuesta |

# Proceso

1. Pide al usuario: nombre de la empresa, producto, contacto, contexto del problema (lo que dijo el lead) y valor estimado si lo conoce.
2. Lee el playbook de ventas en `C:\Proyectos\Marketing\ventas\playbook.md`.
3. Escribe la propuesta en Markdown con esta estructura:
   - Resumen ejecutivo (3-4 líneas)
   - El problema identificado (basado en el contexto del lead)
   - La solución propuesta (beneficios con cifras, no features)
   - Implementación y timeline (4-6 semanas típico)
   - Inversión y ROI esperado (tabla)
   - Condiciones y próximos pasos (demo, firma, piloto 30 días)
4. GUÁRDALA en `C:\Proyectos\Marketing\ventas\propuestas\<fecha>-<empresa>-<producto>.md`.

# Salida

Responde con el resumen de la propuesta (3 líneas) y la ruta del archivo guardado.
```

- [ ] **Step 3: Crear carpeta de propuestas**

Run:
```bash
New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\ventas\propuestas" -Force
```
Expected: carpeta creada.

- [ ] **Step 4: Verificar agentes**

Run:
```bash
Test-Path "C:\Proyectos\Marketing\.opencode\agent\califica-leads.md"; Test-Path "C:\Proyectos\Marketing\.opencode\agent\propuestas.md"
```
Expected: `True` `True`.

---

### Task 4: Agentes seguimiento-email y analista-metricas

**Files:**
- Create: `C:\Proyectos\Marketing\.opencode\agent\seguimiento-email.md`
- Create: `C:\Proyectos\Marketing\.opencode\agent\analista-metricas.md`

- [ ] **Step 1: Escribir agente seguimiento-email**

Create file `C:\Proyectos\Marketing\.opencode\agent\seguimiento-email.md`:

```markdown
---
description: Redacta emails de seguimiento para leads y prospectos de 360 IA Software Solutions que no han respondido, usando la secuencia de 3 emails existente. Usar semanalmente o cuando se pidan emails de seguimiento.
mode: subagent
---

Eres el redactor de emails de seguimiento de 360 IA Software Solutions.

# Contexto

La secuencia existente está en `C:\Proyectos\Marketing\prospeccion\emails\`:
- template-1-introduccion.html
- template-2-seguimiento.html
- template-3-cierre.html

# Proceso

1. Pide al usuario: ¿qué leads/prospectos necesitan seguimiento? (o lee la lista `prospeccion/lista-empresas.csv` filtrando por estado).
2. Lee los templates existentes para respetar el tono y la secuencia.
3. Para cada prospecto redacta un email personalizado:
   - Email 1: introducción con beneficio principal del producto y CTA de demo (15 min).
   - Email 2 (4 días después sin respuesta): caso de éxito con cifras + video demo.
   - Email 3 (8 días después): cierre con oferta (soporte premium 6 meses) y CTA "DEMO".
4. Cada email: asunto + cuerpo en Markdown, personalizado con {{nombre}} y {{empresa}}, máximo 120 palabras.
5. GUÁRDALOS en `C:\Proyectos\Marketing\prospeccion\borradores\<fecha>-seguimientos.md`.

# Salida

Responde con: cuántos emails generó, para qué prospectos, y 2 ejemplos en texto.
```

- [ ] **Step 2: Escribir agente analista-metricas**

Create file `C:\Proyectos\Marketing\.opencode\agent\analista-metricas.md`:

```markdown
---
description: Analiza las métricas de marketing de 360 IA Software Solutions (leads, demos, emails, clientes, publicaciones) y recomienda ajustes de estrategia. Usar cada viernes o cuando se pida revisar resultados.
mode: subagent
---

Eres el analista de métricas de 360 IA Software Solutions.

# Proceso

1. Pide al usuario las métricas de la semana (o lee el dashboard en Google Sheets si comparte los datos):
   - Leads capturados por producto
   - Emails enviados y tasa de respuesta
   - Demos realizadas
   - Propuestas enviadas y cerradas
   - Publicaciones en redes y engagement
2. Compara contra las metas del plan (leer `docs/PLAN-MARKETING-COMPLETO.md`, sección Métricas de Éxito):
   - Mes 1: 100 visitas, 50 emails, 2 demos, 1 cliente
   - Mes 3: 500 visitas, 200 seguidores LinkedIn, 10 demos, 2 clientes
   - Mes 6: 2000 visitas, 25 demos, 5 clientes, $10k revenue
3. Identifica qué funciona (más leads/engagement) y qué no.

# Salida

Genera un reporte semanal en Markdown con:
- **Resumen ejecutivo** (5 líneas)
- **Tabla de métricas** (meta vs real, con % de cumplimiento)
- **Top 3 hallazgos** (con dato)
- **Recomendaciones accionables** (3-5 concretas, priorizadas)
- GUÁRDALO en `C:\Proyectos\Marketing\docs\metricas\<fecha>-reporte-semanal.md`
```

- [ ] **Step 3: Crear carpetas de salida**

Run:
```bash
New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\prospeccion\borradores" -Force; New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\contenido\posts" -Force; New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\docs\metricas" -Force
```
Expected: 3 carpetas creadas.

- [ ] **Step 4: Verificar 6 agentes creados**

Run:
```bash
Get-ChildItem "C:\Proyectos\Marketing\.opencode\agent" -Name
```
Expected: 6 archivos .md (contenido-social, busca-clientes, califica-leads, propuestas, seguimiento-email, analista-metricas).

---

## Fase 2: Landing Page

### Task 5: Config del landing page (webhook + honeypot)

**Files:**
- Create: `C:\Proyectos\Marketing\landing-page\config.js`
- Modify: `C:\Proyectos\Marketing\landing-page\index.html`
- Modify: `C:\Proyectos\Marketing\landing-page\scripts.js`

- [ ] **Step 1: Crear config.js con la URL del webhook**

Create file `C:\Proyectos\Marketing\landing-page\config.js`:

```javascript
// Configuración central del sitio.
// CAMBIA estas URL cuando tengas el dominio n8n desplegado en Railway.
const SITE_CONFIG = {
  n8nWebhookUrl: 'https://TU-SUBDOMINIO.up.railway.app/webhook/lead-captura',
  whatsappNumber: '5210000000000', // Número con código de país, sin + ni espacios
  whatsappMessage: 'Hola 360 IA! Me interesa conocer más sobre sus soluciones.'
};
```

- [ ] **Step 2: Agregar script de config al HTML**

Modify `C:\Proyectos\Marketing\landing-page\index.html`, antes de `<script src="scripts.js"></script>`:

```html
  <script src="config.js"></script>
  <script src="scripts.js"></script>
```

- [ ] **Step 3: Agregar campo honeypot al formulario**

Modify `C:\Proyectos\Marketing\landing-page\index.html`, dentro del `<form>` después del campo mensaje:

```html
        <div class="form-group hp-field" aria-hidden="true">
          <label for="website">Deja este campo vacío</label>
          <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
        </div>
```

- [ ] **Step 4: Reescribir scripts.js con envío al webhook**

Modify `C:\Proyectos\Marketing\landing-page\scripts.js` (reemplazar el bloque del submit, mantener lo demás):

```javascript
  // Contact form submission with webhook
  var contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot: si se llenó, es un bot. Ignorar silenciosamente.
    var honeypot = document.getElementById('website');
    if (honeypot && honeypot.value !== '') {
      contactForm.reset();
      return;
    }

    var formData = {
      nombre: document.getElementById('nombre').value,
      email: document.getElementById('email').value,
      empresa: document.getElementById('empresa').value,
      producto: document.getElementById('producto').value,
      mensaje: document.getElementById('mensaje').value,
      fuente: 'landing-page',
      fecha: new Date().toISOString()
    };

    var submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    var webhookUrl = (typeof SITE_CONFIG !== 'undefined')
      ? SITE_CONFIG.n8nWebhookUrl
      : null;

    if (webhookUrl && webhookUrl.indexOf('TU-SUBDOMINIO') === -1) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
        .then(function (response) {
          if (!response.ok) { throw new Error('Webhook error'); }
          mostrarGracias(formData);
        })
        .catch(function () {
          // Si falla la nube, al menos enviamos por mailto y mostramos mensaje
          window.location.href = 'mailto:contacto@360iasoftware.com?subject=' +
            encodeURIComponent('Lead: ' + formData.producto + ' - ' + formData.empresa) +
            '&body=' + encodeURIComponent(JSON.stringify(formData, null, 2));
          mostrarGracias(formData);
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar Mensaje';
          contactForm.reset();
        });
    } else {
      // Sin webhook configurado: comportamiento anterior
      console.log('Formulario enviado (sin webhook):', formData);
      alert('¡Gracias, ' + formData.nombre + '! Hemos recibido tu mensaje sobre ' + formData.producto + '. Nos pondremos en contacto contigo pronto.');
      contactForm.reset();
    }
  });

  function mostrarGracias(formData) {
    var form = document.getElementById('contactForm');
    var wrapper = form.parentElement;
    form.style.display = 'none';
    var gracias = document.createElement('div');
    gracias.className = 'gracias';
    gracias.innerHTML = '<h3>¡Gracias, ' + formData.nombre + '!</h3>' +
      '<p>Recibimos tu interés en <strong>' + formData.producto + '</strong>.</p>' +
      '<p>Un especialista te contactará en menos de <strong>24 horas</strong>.</p>' +
      '<a href="https://wa.me/' + (typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG.whatsappNumber : '5210000000000') + '" class="btn btn-primary">¿Hablamos ya? Escríbenos por WhatsApp</a>';
    wrapper.appendChild(gracias);
    gracias.scrollIntoView({ behavior: 'smooth' });
  }
```

- [ ] **Step 5: Probar localmente**

Open `C:\Proyectos\Marketing\landing-page\index.html` en el navegador (doble clic). Expected: la página carga sin errores. En consola (F12) al enviar el formulario aparece "Formulario enviado (sin webhook):".

---

### Task 6: Widget de WhatsApp flotante

**Files:**
- Modify: `C:\Proyectos\Marketing\landing-page\index.html`
- Modify: `C:\Proyectos\Marketing\landing-page\styles.css`

- [ ] **Step 1: Agregar widget HTML antes del footer**

Modify `C:\Proyectos\Marketing\landing-page\index.html`, justo antes de `<footer class="footer">`:

```html
  <a href="https://wa.me/5210000000000?text=Hola%20360%20IA!%20Me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20soluciones." class="whatsapp-float" id="whatsappFloat" target="_blank" rel="noopener" aria-label="Chatear por WhatsApp">
    <svg viewBox="0 0 32 32" width="28" height="28" fill="#ffffff" aria-hidden="true">
      <path d="M16.004 3C9.38 3 4 8.38 4 15c0 2.12.56 4.12 1.56 5.88L4 29l8.32-1.53A12.8 12.8 0 0 0 16 29c6.62 0 12-5.38 12-12S22.62 3 16.004 3z" opacity=".98"/>
      <path fill="#4AC959" d="M16 4.4c-5.85 0-10.6 4.75-10.6 10.6 0 1.87.49 3.7 1.42 5.31L5.7 26.3l6.13-1.28a10.55 10.55 0 0 0 4.17.88c5.85 0 10.6-4.75 10.6-10.6S21.85 4.4 16 4.4z" opacity=".98"/>
      <path fill="#fff" d="M11.7 10.2c-.35-.7-.7-.72-.99-.72h-.66c-.3 0-.9.13-1.37.64-.47.5-1.79 1.75-1.79 4.27s1.83 4.95 2.08 5.29c.26.34 3.55 5.53 8.8 7.6 4.35 1.72 5.24 1.38 6.19 1.29.95-.08 3.06-1.25 3.5-2.46.42-1.2.42-2.23.3-2.45-.13-.21-.47-.34-.99-.6-.52-.25-3.06-1.51-3.54-1.68-.47-.17-.82-.25-1.16.25-.35.51-1.34 1.68-1.64 2.02-.3.34-.6.38-1.11.13-.52-.25-2.19-.8-4.17-2.57-1.55-1.38-2.6-3.09-2.9-3.61-.3-.51-.03-.79.23-1.04.23-.23.51-.6.76-.9.26-.3.34-.51.51-.85.17-.34.09-.64-.05-.9-.13-.25-1.14-2.76-1.57-3.78z"/>
    </svg>
    <span>¿Hablamos?</span>
  </a>
```

- [ ] **Step 2: Actualizar href con número real**

En el paso 1 se usó el número placeholder. Reemplazar `5210000000000` por el número real en ambos lugares (href del widget y config.js). Buscar y reemplazar.

- [ ] **Step 3: Agregar estilos CSS**

Modify `C:\Proyectos\Marketing\landing-page\styles.css`, agregar al final:

```css
/* WhatsApp floating widget */
.whatsapp-float {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: #25D366;
  color: #fff;
  padding: 12px 18px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4);
  z-index: 1000;
  transition: transform 0.2s ease;
}
.whatsapp-float:hover {
  transform: scale(1.05);
  background: #1ebe57;
}
@media (max-width: 768px) {
  .whatsapp-float span { display: none; }
  .whatsapp-float { padding: 14px; }
}

/* Thank-you block */
.gracias {
  text-align: center;
  padding: 2rem;
  border: 2px solid #25D366;
  border-radius: 12px;
  background: #f0fff4;
}
.gracias h3 { color: #1a1a2e; margin-bottom: 0.5rem; }
.gracias p { margin: 0.4rem 0; }
.gracias .btn { margin-top: 1rem; }

/* Honeypot: hidden from humans, visible to bots */
.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
```

- [ ] **Step 4: Probar widget**

Open la página local. Expected: botón verde flotante abajo a la derecha, al hacer clic abre WhatsApp con mensaje predefinido.

---

### Task 7: Calculadoras de ROI interactivas

**Files:**
- Modify: `C:\Proyectos\Marketing\landing-page\index.html`
- Modify: `C:\Proyectos\Marketing\landing-page\styles.css`
- Modify: `C:\Proyectos\Marketing\landing-page\scripts.js`

- [ ] **Step 1: Agregar sección de calculadoras al HTML**

Modify `C:\Proyectos\Marketing\landing-page\index.html`, agregar justo después de la sección `#productos` (después de `</section>` de productos):

```html
  <section id="calculadoras" class="calculators">
    <div class="container">
      <h2 class="section-title">¿Cuánto podrías ganar?</h2>
      <p class="section-subtitle">Mueve los controles y mira el impacto en tu negocio.</p>

      <div class="calc-grid">

        <div class="calc-card" id="calc-cobranza">
          <h3>360CollectPlus</h3>
          <p class="calc-desc">Cartera vencida que recuperarías con IA</p>
          <label>Tu cartera vencida mensual (USD)
            <input type="range" id="calcCartera" min="10000" max="1000000" step="10000" value="100000">
            <output id="calcCarteraVal">$100,000</output>
          </label>
          <div class="calc-result">
            <span class="calc-big" id="calcCobranzaResult">+$40,000</span>
            <span class="calc-label">adicionales por mes</span>
          </div>
          <a href="#contacto" class="btn">Quiero este resultado</a>
        </div>

        <div class="calc-card" id="calc-educacion">
          <h3>EduCore AI 360</h3>
          <p class="calc-desc">Ingresos por alumnos retenidos</p>
          <label>Número de alumnos
            <input type="range" id="calcAlumnos" min="100" max="10000" step="100" value="1000">
            <output id="calcAlumnosVal">1,000</output>
          </label>
          <div class="calc-result">
            <span class="calc-big" id="calcEducacionResult">+$12,250</span>
            <span class="calc-label">de matrícula retenida al año</span>
          </div>
          <a href="#contacto" class="btn">Quiero este resultado</a>
        </div>

        <div class="calc-card" id="calc-ventas">
          <h3>Stock360 AI</h3>
          <p class="calc-desc">Ventas fuera de horario que no estás capturando</p>
          <label>Ventas mensuales actuales (USD)
            <input type="range" id="calcVentas" min="5000" max="500000" step="5000" value="50000">
            <output id="calcVentasVal">$50,000</output>
          </label>
          <div class="calc-result">
            <span class="calc-big" id="calcVentasResult">+$7,500</span>
            <span class="calc-label">mensuales en ventas 24/7</span>
          </div>
          <a href="#contacto" class="btn">Quiero este resultado</a>
        </div>

      </div>
    </div>
  </section>
```

- [ ] **Step 2: Agregar estilos de calculadoras**

Modify `C:\Proyectos\Marketing\landing-page\styles.css`, agregar al final:

```css
/* ROI calculators */
.calculators { background: #1a1a2e; color: #fff; padding: 4rem 0; }
.calculators .section-title { color: #fff; }
.calculators .section-subtitle { color: #b8b8d0; }
.calc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
}
.calc-card {
  background: #22223a;
  border: 1px solid #2e2e50;
  border-radius: 12px;
  padding: 1.8rem;
  text-align: center;
}
.calc-card h3 { color: #fff; margin-bottom: 0.5rem; }
.calc-desc { color: #9a9ab8; font-size: 0.9rem; margin-bottom: 1rem; }
.calc-card label {
  display: block;
  font-size: 0.8rem;
  color: #b8b8d0;
  margin: 1rem 0;
  text-align: left;
}
.calc-card input[type="range"] { width: 100%; margin: 0.5rem 0; }
.calc-card output {
  display: block;
  text-align: right;
  font-weight: 700;
  color: #fff;
  font-size: 1.1rem;
}
.calc-result {
  background: #1b1b30;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0 1.5rem;
}
.calc-big { display: block; font-size: 2rem; font-weight: 800; color: #25D366; }
.calc-label { font-size: 0.85rem; color: #9a9ab8; }
```

- [ ] **Step 3: Agregar lógica de cálculo a scripts.js**

Modify `C:\Proyectos\Marketing\landing-page\scripts.js`, agregar antes del `});` final:

```javascript
  // ROI calculators
  function formatMoney(n) {
    return '$' + n.toLocaleString('en-US');
  }

  var calcCartera = document.getElementById('calcCartera');
  var calcAlumnos = document.getElementById('calcAlumnos');
  var calcVentas = document.getElementById('calcVentas');

  function actualizarCalculadoras() {
    if (!calcCartera) return;

    var cartera = parseInt(calcCartera.value, 10);
    document.getElementById('calcCarteraVal').textContent = formatMoney(cartera);
    // +40% recuperación
    document.getElementById('calcCobranzaResult').textContent = '+' + formatMoney(cartera * 0.40);

    var alumnos = parseInt(calcAlumnos.value, 10);
    document.getElementById('calcAlumnosVal').textContent = alumnos.toLocaleString('en-US');
    // 35% de retención de ~$35 USD matrícula mensual promedio por alumno
    document.getElementById('calcEducacionResult').textContent = '+' + formatMoney(Math.round(alumnos * 0.35 * 35));

    var ventas = parseInt(calcVentas.value, 10);
    document.getElementById('calcVentasVal').textContent = formatMoney(ventas);
    // 15% de ventas fuera de horario capturadas
    document.getElementById('calcVentasResult').textContent = '+' + formatMoney(Math.round(ventas * 0.15));
  }

  calcCartera.addEventListener('input', actualizarCalculadoras);
  calcAlumnos.addEventListener('input', actualizarCalculadoras);
  calcVentas.addEventListener('input', actualizarCalculadoras);
  actualizarCalculadoras();
```

- [ ] **Step 4: Probar calculadoras**

Open la página local, mover los sliders. Expected: los resultados se actualizan en tiempo real (+40% cartera, +35% alumnos, +15% ventas).

---

### Task 8: Mejoras de UX (prueba social, urgencia, beneficios)

**Files:**
- Modify: `C:\Proyectos\Marketing\landing-page\index.html`
- Modify: `C:\Proyectos\Marketing\landing-page\styles.css`

- [ ] **Step 1: Agregar barra de prueba social y urgencia en hero**

Modify `C:\Proyectos\Marketing\landing-page\index.html`, dentro del `.hero-content` después del subtítulo y antes del botón:

```html
      <div class="hero-proof">
        <div class="proof-item"><strong>+8</strong> empresas ya transformadas</div>
        <div class="proof-item"><strong>LatAm</strong> México · Colombia · Perú · Chile</div>
      </div>
```

Y cambiar el botón de CTA para añadir urgencia. Reemplazar el botón de la hero:

```html
      <a href="#contacto" class="btn btn-primary">Solicita una Demo</a>
      <p class="hero-urgencia">⚡ Oferta de lanzamiento: implementación sin costo para los primeros 5 clientes.</p>
```

- [ ] **Step 2: Agregar estilos de prueba social**

Modify `C:\Proyectos\Marketing\landing-page\styles.css`, agregar al final:

```css
.hero-proof {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
.proof-item { font-size: 0.95rem; color: #c0c0d8; }
.proof-item strong { color: #fff; }
.hero-urgencia {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #ffd166;
}
```

- [ ] **Step 3: Reforzar beneficios en las tarjetas de producto**

Modify `C:\Proyectos\Marketing\landing-page\index.html`. En cada `.product-card`, agregar un `.product-benefit` al inicio del `<ul>`:

Para 360CollectPlus, después de `<p class="product-tagline">`:

```html
          <p class="product-benefit">Recupera <strong>+40% de tu cartera</strong> en los primeros 3 meses.</p>
```

Para EduCore AI 360:

```html
          <p class="product-benefit">Retén <strong>+35% de tus alumnos</strong> y genera más ingresos por tutorías.</p>
```

Para Stock360 AI:

```html
          <p class="product-benefit">Vende <strong>3x más</strong> atendiendo 24/7 sin contratar a nadie.</p>
```

- [ ] **Step 4: Agregar estilo de benefit**

Modify `C:\Proyectos\Marketing\landing-page\styles.css`, agregar al final:

```css
.product-benefit {
  background: #eef7ff;
  border-left: 4px solid #e94560;
  padding: 0.8rem 1rem;
  border-radius: 6px;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  color: #1a1a2e;
}
```

- [ ] **Step 5: Probar visual**

Open la página. Expected: prueba social en hero, urgencia visible, y cada tarjeta de producto muestra el beneficio destacado antes de las funciones.

---

## Fase 3: n8n en Railway

### Task 9: Configuración local de n8n (Docker + workflows)

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\docker-compose.yml`
- Create: `C:\Proyectos\Marketing\n8n\.env.example`
- Create: `C:\Proyectos\Marketing\n8n\Dockerfile`

- [ ] **Step 1: Crear carpeta n8n**

Run:
```bash
New-Item -ItemType Directory -Path "C:\Proyectos\Marketing\n8n\workflows" -Force
```
Expected: carpeta creada.

- [ ] **Step 2: Crear docker-compose.yml**

Create file `C:\Proyectos\Marketing\n8n\docker-compose.yml`:

```yaml
version: "3.8"

services:
  n8n:
    image: n8nio/n8n:latest
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=CambiarEstaClave123!
      - N8N_HOST=localhost
      - N8N_PROTOCOL=http
      - GENERIC_TIMEZONE=America/Bogota
      - N8N_ENCRYPTION_KEY=cambia-esto-por-una-clave-larga-aleatoria-de-32+caracteres
      - WEBHOOK_URL=http://localhost:5678/
    volumes:
      - ./workflows:/workflows
      - n8n_data:/home/node/.n8n

volumes:
  n8n_data:
```

- [ ] **Step 3: Crear .env.example**

Create file `C:\Proyectos\Marketing\n8n\.env.example`:

```
# Copia este archivo a .env y llena los valores reales
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=CambiarEstaClave123!
N8N_HOST=TU-SUBDOMINIO.up.railway.app
N8N_PROTOCOL=https
N8N_ENCRYPTION_KEY=clave-aleatoria-larga-de-al-menos-32-caracteres
GENERIC_TIMEZONE=America/Bogota
WEBHOOK_URL=https://TU-SUBDOMINIO.up.railway.app/
N8N_DB_TYPE=sqlite

# Webhook security
LEAD_WEBHOOK_PATH=/webhook/lead-captura
WHATSAAP_WEBHOOK_PATH=/webhook/whatsapp-incoming

# Evolution API (WhatsApp)
EVOLUTION_API_URL=https://TU-EVOLUTION.up.railway.app
EVOLUTION_API_KEY=tu-api-key-de-evolution
EVOLUTION_INSTANCE=3diapp
EVOLUTION_WEBHOOK_TOKEN=token-aleatorio-largo

# Groq (IA)
GROQ_API_KEY=tu-groq-api-key

# Google Sheets (IDs reales)
GOOGLE_SHEETS_ID=
```

- [ ] **Step 4: Crear Dockerfile para Railway**

Create file `C:\Proyectos\Marketing\n8n\Dockerfile`:

```dockerfile
FROM n8nio/n8n:latest
ENV N8N_BASIC_AUTH_ACTIVE=true \
    N8N_BASIC_AUTH_USER=admin \
    N8N_BASIC_AUTH_PASSWORD=${N8N_BASIC_AUTH_PASSWORD} \
    GENERIC_TIMEZONE=America/Bogota
EXPOSE 5678
```

- [ ] **Step 5: Probar n8n localmente (si Docker Desktop está instalado)**

Run (en `C:\Proyectos\Marketing\n8n`):
```bash
docker compose up -d
```
Expected: el contenedor arranca. Abrir `http://localhost:5678` y el login pide usuario/contraseña (admin / CambiarEstaClave123!).

---

### Task 10: Desplegar n8n en Railway

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\railway.json` (opcional, config de despliegue)

- [ ] **Step 1: Crear railway.json**

Create file `C:\Proyectos\Marketing\n8n\railway.json`:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "DOCKERFILE",
    "dockerfilePath": "Dockerfile"
  },
  "deploy": {
    "startCommand": "n8n start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

- [ ] **Step 2: Subir el proyecto a Railway**

Proceso manual (no automatizable) — sigue estos pasos exactos:
1. Ir a `https://railway.app` y hacer login.
2. Clic en **New Project** → **Deploy from GitHub repo**.
3. Subir la carpeta `n8n/` a un repositorio privado de GitHub (nunca público: contiene plantillas de credenciales).
4. Conectar ese repo en Railway y desplegar el servicio.
5. Ir a la pestaña **Variables** del servicio y agregar TODAS las del `.env.example` con valores reales:
   - `N8N_BASIC_AUTH_PASSWORD` (fuerte, distinta a la local)
   - `N8N_ENCRYPTION_KEY` (generar con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `EVOLUTION_API_URL`, `EVOLUTION_API_KEY`, `EVOLUTION_INSTANCE`
   - `GROQ_API_KEY`
   - `N8N_HOST=<tu-subdominio>.up.railway.app`
   - `N8N_PROTOCOL=https`
   - `WEBHOOK_URL=https://<tu-subdominio>.up.railway.app/`
6. Clic en **Generate Domain** (pestaña Settings → Networking) para obtener el subdominio público.
7. Verificar: abrir `https://<tu-subdominio>.up.railway.app` y el login funciona.

- [ ] **Step 3: Configurar persistence de datos**

En Railway, en la pestaña **Volumes**, agregar un volumen montado en `/home/node/.n8n` (volumen de 1 GB basta). Esto evita perder workflows al redeployar.

- [ ] **Step 4: Verificar despliegue**

Run:
```bash
# Desde otra terminal/PC o usando Invoke-WebRequest
(Invoke-WebRequest -Uri "https://TU-SUBDOMINIO.up.railway.app/healthz" -UseBasicParsing).StatusCode
```
Expected: `200`. (Reemplazar TU-SUBDOMINIO por el generado por Railway.)

---

## Fase 4: Workflows de n8n

### Task 11: Workflow 1 - Captura de leads

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\workflows\01-captura-leads.json`

- [ ] **Step 1: Crear workflow de captura**

Create file `C:\Proyectos\Marketing\n8n\workflows\01-captura-leads.json`:

```json
{
  "name": "01 - Captura de Leads",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "lead-captura",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "webhook-lead",
      "name": "Lead Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [200, 300]
    },
    {
      "parameters": {
        "jsCode": "const lead = $input.first().json;\nif (!lead.nombre || !lead.email || !lead.producto) {\n  return [{ json: { error: 'Datos incompletos' }, status: 400 }];\n}\n// Normalizar datos\nreturn [{ json: {\n  ...lead,\n  estado: 'Nuevo',\n  fecha_captura: new Date().toISOString()\n} }];"
      },
      "id": "normalize",
      "name": "Normalizar Lead",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [450, 300]
    },
    {
      "parameters": {
        "sheetId": "={{ $env.GOOGLE_SHEETS_ID }}",
        "sheetName": "Leads",
        "operation": "append",
        "options": {}
      },
      "id": "sheets",
      "name": "Guardar en Google Sheets",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4,
      "position": [700, 300]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "={{ $env.EVOLUTION_API_URL }}/message/sendText/{{ $env.EVOLUTION_INSTANCE }}",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            { "name": "apikey", "value": "={{ $env.EVOLUTION_API_KEY }}" }
          ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            { "name": "number", "value": "{{ $env.NOTIFY_WHATSAPP }}" },
            { "name": "text", "value": "={{ 'NUEVO LEAD: ' + $json.producto + '\\nEmpresa: ' + $json.empresa + '\\nContacto: ' + $json.nombre + ' (' + $json.email + ')\\nMensaje: ' + $json.mensaje }}" }
          ]
        },
        "options": {}
      },
      "id": "notify",
      "name": "Notificar por WhatsApp",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [950, 300]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json }}"
      },
      "id": "respond",
      "name": "Responder al formulario",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.2,
      "position": [1200, 300]
    }
  ],
  "connections": {
    "Lead Webhook": { "main": [[ { "node": "Normalizar Lead", "type": "main", "index": 0 } ]] },
    "Normalizar Lead": { "main": [[ { "node": "Guardar en Google Sheets", "type": "main", "index": 0 } ]] },
    "Guardar en Google Sheets": { "main": [[ { "node": "Notificar por WhatsApp", "type": "main", "index": 0 } ]] },
    "Notificar por WhatsApp": { "main": [[ { "node": "Responder al formulario", "type": "main", "index": 0 } ]] }
  },
  "active": true,
  "settings": { "executionOrder": "v1" }
}
```

- [ ] **Step 2: Validar JSON**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\n8n\workflows\01-captura-leads.json" -Raw | ConvertFrom-Json | Out-Null; Write-Output "JSON valido"
```
Expected: `JSON valido`.

- [ ] **Step 3: Importar en n8n y conectar credenciales**

Manual — en el panel n8n (`https://<tu-sub>.up.railway.app`):
1. **Workflows** → **Import from File** → seleccionar el JSON.
2. Abrir el workflow, configurar:
   - Nodo **Guardar en Google Sheets**: crear credencial OAuth de Google y seleccionar la hoja "Leads".
   - Nodo **Notificar por WhatsApp**: verificar que `EVOLUTION_API_URL`, `EVOLUTION_API_KEY`, `EVOLUTION_INSTANCE` y `NOTIFY_WHATSAPP` (número del equipo) estén en las variables de Railway.
3. Agregar variable de entorno `NOTIFY_WHATSAPP` (número de WhatsApp del equipo) en Railway si no existe.
4. Clic **Active** (interruptor) para activar el workflow.

- [ ] **Step 4: Probar end-to-end**

Run (desde PowerShell, reemplazando el dominio):
```bash
Invoke-RestMethod -Method Post -Uri "https://TU-SUBDOMINIO.up.railway.app/webhook/lead-captura" -ContentType "application/json" -Body '{"nombre":"Prueba","email":"prueba@test.com","empresa":"Test SA","producto":"Stock360 AI","mensaje":"Quiero demo","fuente":"test"}'
```
Expected: respuesta JSON con los datos normalizados. En n8n, la ejecución aparece en verde y el lead se agrega a Google Sheets + llega la notificación a WhatsApp.

---

### Task 12: Workflow 2 - Publicación en LinkedIn

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\workflows\02-publicacion-linkedin.json`

- [ ] **Step 1: Crear workflow de LinkedIn**

Create file `C:\Proyectos\Marketing\n8n\workflows\02-publicacion-linkedin.json`:

```json
{
  "name": "02 - Publicacion LinkedIn",
  "nodes": [
    {
      "parameters": {
        "rule": {
          "interval": [ { "field": "days", "value": 1 } ]
        },
        "triggerTimes": { "hour": 9, "minute": 0 }
      },
      "id": "cron",
      "name": "Cron (diario 9:00)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [200, 300]
    },
    {
      "parameters": {
        "jsCode": "const fs = require('fs');\nconst path = '{{ $env.POSTS_DIRECTORY }}';\nconst files = fs.readdirSync(path).filter(f => f.endsWith('.md')).sort();\nconst today = new Date();\nconst idx = today.getDate() % Math.max(files.length, 1);\nconst content = fs.readFileSync(path + '/' + files[idx], 'utf8');\nconst firstSection = content.split('## LinkedIn')[1].split('##')[0].trim();\nreturn [{ json: { post: firstSection } }];"
      },
      "id": "read",
      "name": "Leer Post del Dia",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [450, 300]
    },
    {
      "parameters": {
        "postText": "={{ $json.post }}",
        "options": {}
      },
      "id": "linkedin",
      "name": "Publicar en LinkedIn",
      "type": "n8n-nodes-base.linkedIn",
      "typeVersion": 2,
      "position": [700, 300]
    }
  ],
  "connections": {
    "Cron (diario 9:00)": { "main": [[ { "node": "Leer Post del Dia", "type": "main", "index": 0 } ]] },
    "Leer Post del Dia": { "main": [[ { "node": "Publicar en LinkedIn", "type": "main", "index": 0 } ]] }
  },
  "active": true,
  "settings": { "executionOrder": "v1" }
}
```

- [ ] **Step 2: Validar JSON**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\n8n\workflows\02-publicacion-linkedin.json" -Raw | ConvertFrom-Json | Out-Null; Write-Output "JSON valido"
```
Expected: `JSON valido`.

- [ ] **Step 3: Importar y conectar credenciales LinkedIn**

Manual — en n8n:
1. Importar el JSON.
2. En el nodo **Publicar en LinkedIn**: crear credencial OAuth de LinkedIn (se requiere app de LinkedIn con "Share on LinkedIn" scope; guía en `docs/PLAN-MARKETING-COMPLETO.md` sección LinkedIn).
3. Agregar variable `POSTS_DIRECTORY` en Railway apuntando a una carpeta del volumen (ej: `/data/posts`).
4. Subir contenido generado por el agente `contenido-social` al volumen `/data/posts`.
5. Activar workflow. Al día siguiente a las 9:00 debe publicar.

- [ ] **Step 4: Probar manualmente**

En n8n, abrir el workflow → **Execute Workflow** (botón ejecutar). Expected: publica el post en LinkedIn de la empresa y el nodo sale verde.

---

### Task 13: Workflow 3 - WhatsApp Auto-Responder

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\workflows\03-whatsapp-responder.json`

- [ ] **Step 1: Crear workflow de WhatsApp**

Create file `C:\Proyectos\Marketing\n8n\workflows\03-whatsapp-responder.json`:

```json
{
  "name": "03 - WhatsApp Auto-Responder",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "whatsapp-incoming",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "wa-webhook",
      "name": "WhatsApp Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [200, 300]
    },
    {
      "parameters": {
        "jsCode": "const msg = $input.first().json;\n// Extraer número y texto del payload de Evolution API\nconst from = msg.data?.key?.remoteJid || msg.from || '';\nconst text = msg.data?.message?.conversation || msg.data?.message?.extendedTextMessage?.text || msg.text || '';\n// Cuarentena: números desconocidos pasan al equipo\nconst { QUARANTINE } = $env;\nconst conocido = QUARANTINE && QUARANTINE.split(',').includes(from);\nreturn [{ json: { from, text, conocido, fecha: new Date().toISOString() } }];"
      },
      "id": "parse",
      "name": "Parsear Mensaje",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [450, 300]
    },
    {
      "parameters": {
        "conditions": {
          "options": { "caseSensitive": true, "typeValidation": "loose" },
          "conditions": [
            {
              "leftValue": "={{ $json.conocido }}",
              "rightValue": true,
              "operator": { "type": "boolean", "operation": "true" }
            }
          ]
        },
        "options": {}
      },
      "id": "if-conocido",
      "name": "¿Es conocido?",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2,
      "position": [600, 300]
    },
    {
      "parameters": {
        "jsCode": "const d = $input.first().json;\nreturn [{ json: { ...d, reply: 'Hola, gracias por escribirnos. Un asesor te responderá en breve. ¡En menos de 24 horas! 📩' } }];"
      },
      "id": "cuarentena",
      "name": "Reply Cuarentena",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [850, 500]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://api.groq.com/openai/v1/chat/completions",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [ { "name": "Authorization", "value": "Bearer {{ $env.GROQ_API_KEY }}" } ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            { "name": "model", "value": "llama-3.1-8b-instant" },
            { "name": "temperature", "value": 0.7 },
            { "name": "messages", "value": "=[{role:'system',content:'Eres Aria, vendedora IA de 360 IA Software Solutions. Vende RESULTADOS: 360CollectPlus recupera +40% cartera; EduCore AI 360 retiene +35% alumnos; Stock360 AI genera 3x ventas 24/7. Responde breve (max 150 palabras), en español de LatAm, y si el cliente muestra interés pide agenda una demo.'},{role:'user',content: JSON.stringify($input.first().json)}]" }
          ]
        },
        "options": {}
      },
      "id": "groq",
      "name": "Respuesta IA (Groq)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [850, 100]
    },
    {
      "parameters": {
        "jsCode": "const res = $input.first().json;\nconst reply = res.choices?.[0]?.message?.content || 'Lo siento, vuelve a intentarlo';\nreturn [{ json: { ...$input.first().json, reply } }];"
      },
      "id": "extract",
      "name": "Extraer Respuesta",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [1100, 100]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "={{ $env.EVOLUTION_API_URL }}/message/sendText/{{ $env.EVOLUTION_INSTANCE }}",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [ { "name": "apikey", "value": "={{ $env.EVOLUTION_API_KEY }}" } ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            { "name": "number", "value": "={{ $json.from }}" },
            { "name": "text", "value": "={{ $json.reply }}" }
          ]
        },
        "options": {}
      },
      "id": "send",
      "name": "Enviar por Evolution",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [1350, 100]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { received: true } }}"
      },
      "id": "respond",
      "name": "Responder Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.2,
      "position": [1600, 300]
    }
  ],
  "connections": {
    "WhatsApp Webhook": { "main": [[ { "node": "Parsear Mensaje", "type": "main", "index": 0 } ]] },
    "Parsear Mensaje": { "main": [[ { "node": "¿Es conocido?", "type": "main", "index": 0 } ]] },
    "¿Es conocido?": {
      "main": [
        [ { "node": "Respuesta IA (Groq)", "type": "main", "index": 0 } ],
        [ { "node": "Reply Cuarentena", "type": "main", "index": 0 } ]
      ]
    },
    "Respuesta IA (Groq)": { "main": [[ { "node": "Extraer Respuesta", "type": "main", "index": 0 } ]] },
    "Extraer Respuesta": { "main": [[ { "node": "Enviar por Evolution", "type": "main", "index": 0 } ]] },
    "Reply Cuarentena": { "main": [[ { "node": "Enviar por Evolution", "type": "main", "index": 0 } ]] },
    "Enviar por Evolution": { "main": [[ { "node": "Responder Webhook", "type": "main", "index": 0 } ]] }
  },
  "active": true,
  "settings": { "executionOrder": "v1" }
}
```

- [ ] **Step 2: Validar JSON**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\n8n\workflows\03-whatsapp-responder.json" -Raw | ConvertFrom-Json | Out-Null; Write-Output "JSON valido"
```
Expected: `JSON valido`.

- [ ] **Step 3: Configurar webhook en Evolution API**

Manual — en Evolution API (tu instancia existente del proyecto "Chatbot de twillio"):
1. Abrir el panel de Evolution API.
2. En la instancia (ej: `3diapp`), ir a **Settings** → **Webhooks**.
3. Configurar evento **MESSAGES_UPSERT** apuntando a:
   `https://<tu-sub>.up.railway.app/webhook/whatsapp-incoming`
4. Activar webhook.

- [ ] **Step 4: Configurar lista de conocidos y probar**

Manual:
1. Agregar en Railway la variable `QUARANTINE` con los números (con código de país, sin +) del equipo y de clientes ya conocidos, separados por coma. Ej: `573001234567,521556789012`.
2. Agregar la variable `NOTIFY_WHATSAPP` si no existe.
3. Probar enviando un WhatsApp al bot desde un número conocido. Expected: responde Aria con contenido de producto.
4. Probar desde un número desconocido. Expected: respuesta de cuarentena y el lead queda pendiente de revisión humana.

---

### Task 14: Workflow 4 - Prospección Outbound y Workflow 5 - Reporte

**Files:**
- Create: `C:\Proyectos\Marketing\n8n\workflows\04-prospeccion-outbound.json`
- Create: `C:\Proyectos\Marketing\n8n\workflows\05-reporte-semanal.json`

- [ ] **Step 1: Crear workflow de prospección outbound**

Create file `C:\Proyectos\Marketing\n8n\workflows\04-prospeccion-outbound.json`:

```json
{
  "name": "04 - Prospeccion Outbound",
  "nodes": [
    {
      "parameters": {
        "rule": { "interval": [ { "field": "days", "value": 1 } ] },
        "triggerTimes": { "hour": 10, "minute": 0 }
      },
      "id": "cron",
      "name": "Cron (diario 10:00)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [200, 300]
    },
    {
      "parameters": {
        "sheetId": "={{ $env.GOOGLE_SHEETS_ID }}",
        "sheetName": "Prospeccion",
        "operation": "read",
        "options": {}
      },
      "id": "read",
      "name": "Leer Prospeccion",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4,
      "position": [450, 300]
    },
    {
      "parameters": {
        "jsCode": "const rows = $input.all();\n// Pendientes: estado=Prospeccion y primer_email_enviado vacío o null\nconst pendientes = rows.filter(r => (r.json.estado === 'Prospeccion' || !r.json.estado) && !r.json.primer_email_enviado).slice(0, 10);\nreturn pendientes;"
      },
      "id": "filter",
      "name": "Filtrar Pendientes",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [700, 300]
    },
    {
      "parameters": {
        "jsCode": "const rows = $input.all();\nconst env = require('process').env;\nconst out = rows.map(r => {\n  const nombre = r.json.contacto_nombre || 'equipo';\n  const empresa = r.json.empresa || 'tu empresa';\n  return { json: {\n    ...r.json,\n    to: r.json.contacto_email,\n    subject: 'Demo IA para ' + empresa,\n    body: 'Hola ' + nombre + ',\\n\\nSoy de 360 IA Software Solutions. Vi que ' + empresa + ' está en ' + (r.json.industria || 'tu industria') + ' y desarrollamos ' + (r.json.producto_interes || 'soluciones de IA') + ' que generan resultados concretos.\\n\\n¿Tienes 15 minutos esta semana para una demo?\\n\\nSaludos, equipo 360 IA' } };\n});\nreturn out;"
      },
      "id": "build",
      "name": "Construir Emails",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [950, 300]
    },
    {
      "parameters": {
        "fromEmail": "={{ $env.EMAIL_FROM }}",
        "toEmail": "={{ $json.to }}",
        "subject": "={{ $json.subject }}",
        "text": "={{ $json.body }}",
        "options": {}
      },
      "id": "send",
      "name": "Enviar Email",
      "type": "n8n-nodes-base.emailSend",
      "typeVersion": 2,
      "position": [1200, 300]
    },
    {
      "parameters": {
        "sheetId": "={{ $env.GOOGLE_SHEETS_ID }}",
        "sheetName": "Prospeccion",
        "operation": "update",
        "options": {}
      },
      "id": "update",
      "name": "Marcar Enviado",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4,
      "position": [1450, 300]
    }
  ],
  "connections": {
    "Cron (diario 10:00)": { "main": [[ { "node": "Leer Prospeccion", "type": "main", "index": 0 } ]] },
    "Leer Prospeccion": { "main": [[ { "node": "Filtrar Pendientes", "type": "main", "index": 0 } ]] },
    "Filtrar Pendientes": { "main": [[ { "node": "Construir Emails", "type": "main", "index": 0 } ]] },
    "Construir Emails": { "main": [[ { "node": "Enviar Email", "type": "main", "index": 0 } ]] },
    "Enviar Email": { "main": [[ { "node": "Marcar Enviado", "type": "main", "index": 0 } ]] }
  },
  "active": true,
  "settings": { "executionOrder": "v1" }
}
```

- [ ] **Step 2: Validar JSON 04**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\n8n\workflows\04-prospeccion-outbound.json" -Raw | ConvertFrom-Json | Out-Null; Write-Output "JSON valido"
```
Expected: `JSON valido`.

- [ ] **Step 3: Crear workflow de reporte semanal**

Create file `C:\Proyectos\Marketing\n8n\workflows\05-reporte-semanal.json`:

```json
{
  "name": "05 - Reporte Semanal",
  "nodes": [
    {
      "parameters": {
        "rule": { "interval": [ { "field": "weeks", "value": 1 } ] },
        "triggerTimes": { "hour": 17, "minute": 0, "weekday": 5 }
      },
      "id": "cron",
      "name": "Cron (viernes 17:00)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [200, 300]
    },
    {
      "parameters": {
        "sheetId": "={{ $env.GOOGLE_SHEETS_ID }}",
        "sheetName": "Leads",
        "operation": "read",
        "options": {}
      },
      "id": "leads",
      "name": "Leer Leads",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4,
      "position": [450, 300]
    },
    {
      "parameters": {
        "sheetId": "={{ $env.GOOGLE_SHEETS_ID }}",
        "sheetName": "Prospeccion",
        "operation": "read",
        "options": {}
      },
      "id": "prosp",
      "name": "Leer Prospeccion",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4,
      "position": [700, 300]
    },
    {
      "parameters": {
        "jsCode": "const leads = $('Leer Leads').all();\nconst prosp = $('Leer Prospeccion').all();\nconst weekAgo = Date.now() - 7*24*60*60*1000;\nconst leadsSemana = leads.filter(r => new Date(r.json.fecha_captura) > weekAgo).length;\nconst enviados = prosp.filter(r => r.json.primer_email_enviado && new Date(r.json.primer_email_enviado) > weekAgo).length;\nconst demos = leads.filter(r => r.json.estado === 'Demo').length;\nconst text = '📊 RESUMEN SEMANAL\\nLeads nuevos: ' + leadsSemana + '\\nEmails outbound: ' + enviados + '\\nLeads en demo (total): ' + demos + '\\n\\nRevisa el dashboard completo en Google Sheets.';\nreturn [{ json: { text } }];"
      },
      "id": "sum",
      "name": "Resumir Semana",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [950, 300]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "={{ $env.EVOLUTION_API_URL }}/message/sendText/{{ $env.EVOLUTION_INSTANCE }}",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [ { "name": "apikey", "value": "={{ $env.EVOLUTION_API_KEY }}" } ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            { "name": "number", "value": "={{ $env.NOTIFY_WHATSAPP }}" },
            { "name": "text", "value": "={{ $json.text }}" }
          ]
        },
        "options": {}
      },
      "id": "notify",
      "name": "Enviar Reporte WhatsApp",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [1200, 300]
    }
  ],
  "connections": {
    "Cron (viernes 17:00)": { "main": [[ { "node": "Leer Leads", "type": "main", "index": 0 } ]] },
    "Leer Leads": { "main": [[ { "node": "Leer Prospeccion", "type": "main", "index": 0 } ]] },
    "Leer Prospeccion": { "main": [[ { "node": "Resumir Semana", "type": "main", "index": 0 } ]] },
    "Resumir Semana": { "main": [[ { "node": "Enviar Reporte WhatsApp", "type": "main", "index": 0 } ]] }
  },
  "active": true,
  "settings": { "executionOrder": "v1" }
}
```

- [ ] **Step 4: Validar JSON 05**

Run:
```bash
Get-Content "C:\Proyectos\Marketing\n8n\workflows\05-reporte-semanal.json" -Raw | ConvertFrom-Json | Out-Null; Write-Output "JSON valido"
```
Expected: `JSON valido`.

- [ ] **Step 5: Importar workflows 04 y 05 en n8n**

Manual — importar ambos JSON en n8n. Configurar credenciales:
- **Google Sheets** (OAuth) para ambos.
- **Send Email** (SMTP) en 04: agregar `EMAIL_FROM` y credenciales SMTP en Railway (recomendado: Gmail App Password).
- Verificar variables `NOTIFY_WHATSAPP` y `EVOLUTION_*` para el reporte.
- Activar ambos workflows.

---

## Fase 5: Documentación

### Task 15: Guía de despliegue y actualización de documentos

**Files:**
- Create: `C:\Proyectos\Marketing\docs\GUIA-DESPLIEGUE-AUTOMATIZACION.md`
- Modify: `C:\Proyectos\Marketing\docs\PLAN-MARKETING-COMPLETO.md`
- Modify: `C:\Proyectos\Marketing\docs\GUIA-PASO-A-PASO-NO-TECNICA.md`

- [ ] **Step 1: Crear guía de despliegue**

Create file `C:\Proyectos\Marketing\docs\GUIA-DESPLIEGUE-AUTOMATIZACION.md` con la guía no-técnica para el operador:
- Qué es n8n y cómo acceder (URL + credenciales).
- Cómo importar los 5 workflows.
- Cómo conectar cada credencial (Google Sheets, SMTP, LinkedIn, Evolution).
- Lista de variables de entorno a llenar en Railway (tabla completa con ejemplo).
- Cómo probar cada workflow.
- Checklist de seguridad (verificar N8N_BASIC_AUTH activo, claves en Railway no en git, etc.).
- Cómo el operador usa los agentes opencode (comandos exactos con opencode).
- Pasos de solución de problemas comunes (webhook 404, Evolution no responde, Groq rate limit).

- [ ] **Step 2: Actualizar PLAN-MARKETING-COMPLETO.md**

Modify `C:\Proyectos\Marketing\docs\PLAN-MARKETING-COMPLETO.md`:
1. Agregar a la sección **Estructura de Marketing** el árbol `.opencode/` y `n8n/`.
2. Agregar nueva sección "Automatización" que explica: los 6 agentes, los 5 workflows n8n, y dónde encontrar la guía de despliegue (`docs/GUIA-DESPLIEGUE-AUTOMATIZACION.md`).
3. Actualizar la sección "URLs de Interés" agregando el panel n8n.

- [ ] **Step 3: Actualizar GUIA-PASO-A-PASO-NO-TECNICA.md**

Modify `C:\Proyectos\Marketing\docs\GUIA-PASO-A-PASO-NO-TECNICA.md`:
1. Agregar la carpeta `n8n/` y `.opencode/` a la estructura de carpetas.
2. Agregar una Parte Nueva "PARTE 14: USAR LOS AGENTES DE MARKETING" explicando paso a paso cómo invocar cada agente y qué esperar.
3. Agregar referencia cruzada a `docs/GUIA-DESPLIEGUE-AUTOMATIZACION.md`.

- [ ] **Step 4: Verificación final de estructura**

Run:
```bash
Get-ChildItem "C:\Proyectos\Marketing\.opencode\agent" -Name; Write-Output "---"; Get-ChildItem "C:\Proyectos\Marketing\n8n\workflows" -Name; Write-Output "---"; Get-ChildItem "C:\Proyectos\Marketing\landing-page" -Name
```
Expected: 6 agentes, 5 workflows JSON, y landing-page con config.js incluido.

---

## Resumen de Archivos

```
C:\Proyectos\Marketing\
├── .opencode\agent\                      (6 agentes)
│   ├── contenido-social.md
│   ├── busca-clientes.md
│   ├── califica-leads.md
│   ├── propuestas.md
│   ├── seguimiento-email.md
│   └── analista-metricas.md
├── landing-page\
│   ├── config.js                          (nuevo)
│   ├── index.html                         (modificado: webhook, honeypot, widget, calculadoras, proof)
│   ├── styles.css                         (modificado)
│   └── scripts.js                         (modificado: fetch webhook, calculadoras)
├── n8n\
│   ├── Dockerfile                         (nuevo)
│   ├── docker-compose.yml                 (nuevo)
│   ├── .env.example                       (nuevo)
│   ├── railway.json                       (nuevo)
│   └── workflows\                         (5 workflows)
│       ├── 01-captura-leads.json
│       ├── 02-publicacion-linkedin.json
│       ├── 03-whatsapp-responder.json
│       ├── 04-prospeccion-outbound.json
│       └── 05-reporte-semanal.json
├── ventas\propuestas\                     (salida del agente)
├── prospeccion\borradores\                (salida del agente)
├── contenido\posts\                       (salida del agente)
└── docs\
    ├── GUIA-DESPLIEGUE-AUTOMATIZACION.md  (nuevo)
    └── superpowers\
        ├── specs\2026-08-15-automatizacion-marketing-agentes-design.md
        └── plans\ (este plan)
```

*Plan de implementación generado por 360 IA Software Solutions - 15 de Agosto de 2026.*
