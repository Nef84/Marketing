# Guía Paso a Paso Completa - Plan de Marketing
## Para Ejecutar sin Conocimientos Técnicos

**IMPORTANTE:** Esta guía está escrita para alguien que NO sabe de computación. Cada paso incluye exactamente qué hacer, qué ver en pantalla, y qué hacer si algo sale mal.

**Antes de empezar, necesitas:**
- Una computadora con internet
- Correo electrónico (Gmail o similar)
- Navegador Google Chrome o Microsoft Edge
- 2-4 horas diarias disponibles

---

# PARTE 1: REGISTRAR EL NOMBRE DEL SITIO WEB (DOMINIO)

## ¿Qué es un dominio?
Es el nombre de tu sitio web, como "google.com" o "facebook.com". Nosotros queremos algo como "360iasoftware.com".

## Paso 1.1: Crear cuenta en Namecheap

1. Abrir el navegador (Chrome o Edge)
2. Escribir en la barra de arriba: **www.namecheap.com**
3. Presionar **Enter**
4. Esperar a que cargue la página (se ve azul y blanco)
5. Buscar arriba a la derecha un botón que dice **"Sign Up"** o **"Crear cuenta"** y hacer clic
6. Aparecerá un formulario. Llenar:
   - **Username:** escribir un nombre de usuario (ej: 360iasoftware)
   - **Password:** escribir una contraseña segura (ej: Marketing2026!)
   - **First Name:** tu nombre
   - **Last Name:** tu apellido
   - **Email:** tu correo electrónico
7. Presionar **"Create Account"** o **"Crear cuenta"**
8. Ir a tu correo electrónico y buscar un email de Namecheap
9. Abrir el email y hacer clic en el enlace de verificación
10. Volver a Namecheap - ya tienes cuenta

## Paso 1.2: Comprar el dominio

1. En la página principal de Namecheap, arriba hay una barra de búsqueda grande
2. Escribir: **360iasoftware.com**
3. Presionar **Enter** o hacer clic en la lupa
4. Aparecerá si el nombre está disponible:
   - Si dice **"Available"** en verde → ¡Perfecto! Continuar
   - Si dice **"Taken"** en rojo → Probando otro nombre:
     - Intentar: **360iasolutions.com**
     - Si no: **360solucionesia.com**
     - Si no: **soluciones360ia.com**
5. Junto al nombre disponible, verás un precio (ej: $8.88/año)
6. Hacer clic en el carrito 🛒 o botón **"Add to Cart"**
7. Ir al carrito (arriba a la derecha)
8. Verificar que dice **1 year** (1 año)
9. Hacer clic en **"Checkout"** o **"Pagar"**
10. Llenar información de pago:
    - Nombre
    - Dirección
    - País
    - Método de pago (tarjeta de crédito o PayPal)
11. Presionar **"Pay"** o **"Pagar"**
12. ¡Listo! Ya tienes tu dominio

## Paso 1.3: Guardar la información

**MUY IMPORTANTE - Guardar en un papel o archivo:**
- Nombre de usuario: _________________
- Contraseña: _________________
- Nombre del dominio comprado: _________________
- Fecha de compra: _________________
- Fecha de renovación: _________________

---

# PARTE 2: PUBLICAR EL SITIO WEB (LANDING PAGE)

## ¿Qué es GitHub Pages?
Es un servicio gratuito de Microsoft que publica sitios web sin costo. Es como tener tu propia página gratis.

## Paso 2.1: Crear cuenta en GitHub

1. Abrir el navegador
2. Escribir: **www.github.com**
3. Presionar **Enter**
4. Hacer clic en **"Sign up"** (arriba a la derecha)
5. Aparecerá una pantalla azul oscuro. Empezar a escribir tu email
6. Seguir las instrucciones en pantalla:
   - Email: tu correo
   - Password: crear una contraseña
   - Username: escribir algo como **360iasoftware** (sin espacios)
7. Presionar **"Create account"** o **"Crear cuenta"**
8. Ir a tu correo y buscar el email de GitHub
9. Abrir y hacer clic en el enlace de verificación
10. Volver a GitHub - ya tienes cuenta

## Paso 2.2: Crear el repositorio (carpeta del sitio web)

1. En GitHub, arriba a la derecha hay un ícono **+** (signo más)
2. Hacer clic en el **+**
3. Seleccionar **"New repository"** (Crear repositorio)
4. Aparecerá un formulario. Llenar EXACTAMENTE así:
   - **Repository name:** escribir tu-nombre-de-usuario.github.io
     - Ejemplo: si tu usuario es "360iasoftware", escribir: **360iasoftware.github.io**
     - ¡MUY IMPORTANTE! Debe ser tu-usuario.github.io (todo junto, con puntos)
   - **Description:** "Sitio web de 360 IA Software Solutions"
   - Seleccionar **"Public"**
   - Marcar la casilla **"Add a README file"**
5. Presionar **"Create repository"**
6. ¡Listo! Ya tienes tu carpeta virtual

## Paso 2.3: Subir los archivos del sitio web

**Necesitas tener los archivos del sitio web en tu computadora**

1. En GitHub, dentro de tu repositorio, hacer clic en **"Add file"** → **"Upload files"**
2. Aparecerá una zona donde puedes arrastrar archivos
3. Abrir la carpeta: **C:\Proyectos\Marketing\landing-page\**
4. Seleccionar TODOS los archivos:
   - index.html
   - styles.css
   - scripts.js
5. Arrastrarlos a la zona de GitHub
6. Esperar a que carguen (verás barra de progreso)
7. Una vez cargados todos, escribir abajo: **"Publicar sitio web"**
8. Hacer clic en **"Commit changes"**

## Paso 2.4: Subir la carpeta de imágenes

1. En GitHub, dentro de tu repositorio, hacer clic en **"Add file"** → **"Create new file"**
2. En el nombre del archivo, escribir: **img/logo-360ia.png** (esto crea la carpeta img automáticamente)
3. Aparecerá un editor. NO escribir nada ahí
4. En lugar de escribir, hacer clic en **"Upload files"** (que aparece arriba)
5. Ir a la carpeta: **C:\Proyectos\Marketing\landing-page\img\**
6. Seleccionar TODAS las imágenes:
   - logo-360ia.png
   - logo-360collectplus.png
   - logo-educore.png
   - logo-stock360.png
7. Arrastrarlas a GitHub
8. Hacer clic en **"Commit changes"**

## Paso 2.5: Activar el sitio web

1. En tu repositorio, hacer clic en **"Settings"** (engranaje arriba a la derecha)
2. En el menú de la izquierda, hacer clic en **"Pages"**
3. En **"Source"**, seleccionar:
   - **Branch:** main
   - **Folder:** / (root)
4. Hacer clic en **"Save"**
5. Esperar 2-3 minutos
6. Aparecerá un mensaje verde que dice: **"Your site is published at https://tu-usuario.github.io"**
7. Hacer clic en ese enlace para ver tu sitio web

## Paso 2.6: Verificar que funciona

1. Abrir el enlace en una nueva pestaña
2. Deberías ver el sitio web de 360 IA Software Solutions
3. Verificar:
   - [ ] El logo de la empresa se ve bien
   - [ ] Los logos de los productos se ven
   - [ ] Puedes hacer clic en los botones
   - [ ] El formulario de contacto está
4. Probar en el celular:
   - Abrir la app de GitHub en el celular (descargar de App Store o Play Store)
   - Ir al sitio web para ver cómo se ve en móvil

## Paso 2.7: Conectar tu dominio comprado

1. Ir a Namecheap (namecheap.com)
2. Iniciar sesión con tu usuario y contraseña
3. Ir a **"Domain List"** o **"Lista de dominios"**
4. Hacer clic en **"Manage"** junto a tu dominio
5. Encontrar la sección **"NAMESERVERS"** o **"Servidores de nombres"**
6. Seleccionar **"Custom DNS"**
7. Escribir estos dos valores:
   - nameserver1: **ghs.googlehosted.com**
   - nameserver2: **ghs.googlehosted.com**
8. Hacer clic en el ícono de guardar (✅)
9. Esperar 24-48 horas para que funcione
10. Mientras tanto, el sitio web sigue funcionando en la dirección de GitHub

**NOTA:** Puede tardar hasta 48 horas. Si después de 2 días no funciona, contactar soporte de Namecheap.

---

# PARTE 3: CONFIGURAR LINKEDIN EMPRESA

## Paso 3.1: Crear perfil personal (si no tienes)

1. Abrir el navegador
2. Ir a: **www.linkedin.com**
3. Hacer clic en **"Join now"** o **"Unirse ahora"**
4. Llenar:
   - Email
   - Contraseña
   - Nombre
   - País
5. Seguir las instrucciones para completar tu perfil personal
6. **MUY IMPORTANTE:** Usar foto real (no logo)

## Paso 3.2: Crear página de empresa

1. En LinkedIn, arriba hacer clic en **"Work"** (icono de cuadrícula)
2. Seleccionar **"Create a Company Page"** o **"Crear página de empresa"**
3. Seleccionar **"Small business"** (Negocio pequeño)
4. Llenar:
   - **Company name:** 360 IA Software Solutions
   - **LinkedIn public URL:** 360iasoftware
   - **Industry:** Software Information & Technology
   - **Company size:** 2-10 employees
   - **Year founded:** 2026
   - **Logo:** Subir el archivo **logo-360ia.png** de la carpeta img
   - **Description:** "Soluciones de inteligencia artificial para empresas en Latinoamérica. Ofrecemos 3 productos: 360CollectPlus, EduCore AI 360 y Stock360 AI."
5. Hacer clic en **"Create page"** o **"Crear página"**

## Paso 3.3: Completar el perfil de la empresa

1. Una vez creada, hacer clic en **"Edit"** o **"Editar"**
2. Completar TODO:
   - **Banner:** Crear una imagen de 1128x191 píxeles
     - Ir a **www.canva.com** (crear cuenta gratis)
     - Buscar plantilla de "LinkedIn Banner"
     - Personalizar con: "Inteligencia Artificial para Empresas - 360 IA Software Solutions"
     - Descargar como imagen
     - Subir a LinkedIn
   - **Website:** https://tu-usuario.github.io (o tu dominio cuando funcione)
   - **Phone:** tu número
   - **Email:** tu correo
   - **Address:** tu dirección (opcional)
3. Guardar cambios

## Paso 3.4: Publicar primer post

1. En la página de tu empresa, hacer clic en **"Start a post"** o **"Crear publicación"**
2. Copiar y pegar este texto:

---

🚀 **¡Lanzamos 360 IA Software Solutions!**

Somos una empresa especializada en crear soluciones de inteligencia artificial para empresas en Latinoamérica.

**Nuestros 3 productos principales:**

✅ **360CollectPlus** - Plataforma de cobranza inteligente con IA que recupera hasta un 40% más de cartera

✅ **EduCore AI 360** - Sistema de gestión educativa que detecta estudiantes en riesgo y aumenta la retención un 35%

✅ **Stock360 AI** - Agente de ventas 24/7 con IA que vende por WhatsApp y web automáticamente

🎯 ¿Quieres saber cómo la IA puede impulsar tu negocio?

💬 Solicita una demo gratuita: [enlace a tu landing page]

#InteligenciaArtificial #IA #Empresas #LatAm #Tecnología #Software

---

3. Hacer clic en **"Post"** o **"Publicar"**
4. ¡Listo! Tu primer post está publicado

---

# PARTE 4: CREAR ONE-PAGERS EN PDF

## ¿Qué es un one-pager?
Es una página resumen de un producto que puedes enviar por email a clientes potenciales.

## Paso 4.1: Convertir HTML a PDF

**Para cada producto (360CollectPlus, EduCore AI 360, Stock360 AI):**

1. Abrir la carpeta: **C:\Proyectos\Marketing\materiales\**
2. Hacer doble clic en el archivo HTML (ej: 360collectplus-onepager.html)
3. Se abrirá en el navegador
4. Ver la página completa del producto
5. Presionar **Ctrl + P** (al mismo tiempo) para imprimir
6. En **"Destination"** o **"Destino"**, seleccionar **"Save as PDF"** o **"Guardar como PDF"**
7. Hacer clic en **"Save"** o **"Guardar"**
8. Guardar en: **C:\Proyectos\Marketing\materiales\**
9. Nombrar: **360collectplus-onepager.pdf**
10. Repetir para los otros 2 productos

## Paso 4.2: Verificar los PDFs

1. Abrir cada PDF que creaste
2. Verificar que:
   - [ ] Se ve completo (no cortado)
   - [ ] Los logos se ven bien
   - [ ] El texto es legible
   - [ ] No hay errores de diseño

---

# PARTE 5: CONFIGURAR BLOG

## Paso 5.1: Crear cuenta en WordPress

1. Ir a: **www.wordpress.com**
2. Hacer clic en **"Start your website"** o **"Comienza tu sitio web"**
3. Llenar:
   - Email: tu correo
   - Username: 360iasoftware
   - Password: crear contraseña
4. Hacer clic en **"Create your account"**
5. Ir a tu correo y verificar la cuenta

## Paso 5.2: Configurar el blog

1. WordPress te preguntará para qué es el sitio
2. Seleccionar: **"Share ideas and information"**
3. Seleccionar: **"Just me"**
4. Elegir nombre del sitio: **Blog de 360 IA Software Solutions**
5. Seleccionar tema gratuito (buscar "business" o "corporate")
6. En **"Free"** plan, seleccionar un dominio como: **360iasoftware.wordpress.com**
7. Completar el setup

## Paso 5.3: Crear categorías

1. En el menú de la izquierda, ir a **"Posts"** → **"Categories"**
2. Agregar estas categorías:
   - Cobranza Inteligente
   - Educación con IA
   - Ventas Automatizadas
   - General
3. Hacer clic en **"Add new category"** para cada una

## Paso 5.4: Publicar primer artículo

1. En el menú, ir a **"Posts"** → **"Add new"**
2. Aparecerá el editor de WordPress
3. Copiar el contenido del archivo: **C:\Proyectos\Marketing\blog\articulos\01-cobranza-inteligente-ia.md**
4. Pegarlo en el editor
5. Ajustar:
   - Título: el que viene en el archivo
   - Categoría: "Cobranza Inteligente"
   - Imagen destacada: buscar una imagen relacionada en la galería de WordPress o Canva
6. Hacer clic en **"Preview"** para ver cómo se ve
7. Si está bien, hacer clic en **"Publish"** o **"Publicar"**

## Paso 5.5: Publicar los otros artículos

Repetir el paso 5.4 para:
- Artículo 2: **02-educacion-inteligente-ia.md** (categoría: Educación con IA)
- Artículo 3: **03-ventas-automaticas-ia.md** (categoría: Ventas Automatizadas)

---

# PARTE 6: CREAR VIDEOS DEMO

## Paso 6.1: Instalar OBS Studio

1. Ir a: **www.obsproject.com**
2. Hacer clic en **"Download OBS Studio"**
3. Seleccionar tu sistema operativo (Windows)
4. Descargar el instalador
5. Abrir el archivo descargado
6. Seguir el instalador (Next, Next, Install, Finish)
7. Abrir OBS Studio

## Paso 6.2: Configurar OBS Studio

1. Al abrir, aparecerá un asistente
2. Seleccionar **"Optimize for recording"**
3. Resolución: **1920x1080**
4. FPS: **30**
5. Terminar el asistente

## Paso 6.3: Grabar el primer video (360CollectPlus)

1. Abrir el navegador con el sistema 360CollectPlus
   - Ir a la URL del sistema
   - Tener los datos de entrada listos (credenciales)
2. Abrir OBS Studio
3. En **"Sources"** (abajo), hacer clic en **"+"**
4. Seleccionar **"Window Capture"**
5. Seleccionar la ventana del navegador
6. Hacer clic en **"Start Recording"**
7. Abrir el navegador y empezar a demostrar el sistema
8. **Leer el script del video:** C:\Proyectos\Marketing\videos\script-360collectplus.md
9. Seguir el script paso a paso
10. Cuando termines, volver a OBS y hacer clic en **"Stop Recording"**
11. El video se guardó en: **C:\Users\[tu-usuario]\Videos\**

## Paso 6.4: Editar el video

**Opción fácil: No editar**
- Si no sabes editar, no pasa nada
- El video se puede subir tal cual

**Opción con editor gratuito:**
1. Descargar **DaVinci Resolve** (gratuito): **www.blackmagicdesign.com/products/davinciresolve**
2. Importar el video
3. Cortar partes no deseadas
4. Agregar título al inicio
5. Exportar en 1080p

## Paso 6.5: Subir a YouTube

1. Ir a: **www.youtube.com**
2. Iniciar sesión con tu cuenta de Google
3. Hacer clic en el ícono de cámara 📹 arriba
4. Seleccionar **"Upload video"**
5. Seleccionar el video que grabaste
6. Llenar:
   - **Title:** "360CollectPlus - Demo de Cobranza Inteligente con IA"
   - **Description:** 
     ```
     360CollectPlus es nuestra plataforma de cobranza inteligente con IA.
     
     ✅ Segmenta automáticamente tu cartera
     ✅ Genera estrategias de cobranza personalizadas
     ✅ Aumenta recuperación hasta un 40%
     ✅ Reduce costos de gestión un 40%
     
     Solicita tu demo gratuita: [enlace a landing page]
     
     #IA #Cobranza #Fintech #LatAm
     ```
   - **Tags:** 360collectplus, cobranza, ia, inteligencia artificial, fintech
7. Hacer clic en **"Publish"** o **"Publicar"**

## Paso 6.6: Crear los otros videos

Repetir los pasos 6.3 a 6.5 para:
- Video 2: EduCore AI 360 (script: script-educore-ai-360.md)
- Video 3: Stock360 AI (script: script-stock360-ai.md)

---

# PARTE 7: CREAR LISTA DE EMPRESAS A CONTACTAR

## Paso 7.1: Abrir la plantilla

1. Ir a la carpeta: **C:\Proyectos\Marketing\prospeccion\**
2. Abrir **lista-empresas.csv** con Excel o Google Sheets

## Paso 7.2: Buscar empresas financieras (para 360CollectPlus)

1. Abrir Google (www.google.com)
2. Buscar: **"empresas de cobranza México"**
3. Ver los resultados:
   - Abrir cada página web que aparezca
   - Buscar nombre de la empresa
   - Buscar email de contacto (generalmente está en "Contacto")
   - Buscar teléfono
   - Buscar nombre del gerente o director (en LinkedIn)
4. Llenar la tabla en Excel con:

| Columna | Qué escribir |
|---------|--------------|
| Nombre | Nombre de la empresa |
| País | México, Colombia, etc. |
| Industria | Cobranza, Financiera |
| Tamaño | Pequeña/Mediana/Grande |
| Contacto | Nombre del gerente |
| Email | Email de contacto |
| Teléfono | Teléfono |
| Producto | 360CollectPlus |
| Estado | Prospección |

5. Repetir hasta tener 20 empresas financieras

## Paso 7.3: Buscar empresas educativas (para EduCore AI 360)

1. En Google, buscar: **"colegios privados México"** o **"universidades Colombia"**
2. Repetir el proceso anterior
3. Llenar 20 empresas educativas

## Paso 7.4: Buscar empresas de retail (para Stock360 AI)

1. En Google, buscar: **"tiendas online México"** o **"retail Colombia"**
2. Repetir el proceso anterior
3. Llenar 20 empresas de retail

## Paso 7.5: Usar LinkedIn para buscar contactos

1. Ir a LinkedIn
2. En la barra de búsqueda, escribir: **"gerente general"** + nombre de empresa
3. Hacer clic en la persona que aparezca
4. Copiar su nombre y cargo
5. Si puedes, enviar solicitud de conexión:
   - Hacer clic en **"Connect"**
   - Escribir mensaje: "Hola [Nombre], estoy explorando cómo la IA puede ayudar a [empresa]. ¿Conectamos?"
6. Llenar la información en tu lista

## Paso 7.6: Verificar la lista

Al finalizar, tener:
- 20 empresas financieras
- 20 empresas educativas
- 20 empresas de retail
- **Total: 60 empresas**

---

# PARTE 8: ENVIAR EMAILS DE PROSPECCIÓN

## Paso 8.1: Preparar los templates de email

1. Ir a la carpeta: **C:\Proyectos\Marketing\prospeccion\emails\**
2. Abrir **template-1-introduccion.html** con el navegador
3. Copiar TODO el contenido
4. Ir a Gmail (www.gmail.com) o Outlook
5. Crear un borrador nuevo
6. Pegar el contenido
7. Guardar como plantilla:
   - En Gmail: hacer clic en los tres puntos ⋮ → "Templates" → "Save draft as template"
8. Repetir para template-2 y template-3

## Paso 8.2: Enviar emails (10 por día)

**Lunes a viernes, 10 emails por día:**

1. Abrir tu lista de empresas (Excel)
2. Seleccionar las primeras 10 empresas que no hayas contactado
3. Para cada empresa:
   a. Abrir Gmail
   b. Hacer clic en **"Compose"** o **"Redactar"**
   c. En **"To"**, escribir el email de la empresa
   d. En **"Subject"**, escribir: "Consulta sobre [nombre del producto] para [nombre de la empresa]"
   e. En el cuerpo del email, copiar el template de introducción
   f. **PERSONALIZAR:**
      - Cambiar {{nombre}} por el nombre del contacto
      - Cambiar {{empresa}} por el nombre de la empresa
   g. Hacer clic en **"Send"** o **"Enviar"**
4. Marcar en tu lista que enviaste email a esa empresa
5. Esperar 4 días para el segundo email

## Paso 8.3: Enviar segundo email (seguimiento)

**Si no te respondieron en 4 días:**

1. Buscar en Gmail el email que enviaste
2. Hacer clic en **"Reply"** o **"Responder"**
3. Copiar el template-2-seguimiento
4. Pegar en la respuesta
5. Enviar

## Paso 8.4: Enviar tercer email (cierre)

**Si no te respondieron en 4 días más:**

1. Repetir el proceso
2. Usar template-3-cierre

---

# PARTE 9: REALIZAR DEMOS

## Paso 9.1: Preparar la demo

1. Cuando alguien te responda positivamente
2. Proponer fecha y hora
3. Enviar enlace de Zoom (crear cuenta gratis en zoom.us)
4. Preparar:
   - Computadora con el sistema abierto
   - Datos de demo listos (credenciales)
   - Script del video para guiar la demo
   - One-pager en PDF para enviar después

## Paso 9.2: Realizar la demo

1. Iniciar Zoom
2. Compartir pantalla
3. Seguir la estructura:
   - **Minuto 0-2:** Presentación personal
   - **Minuto 2-5:** Preguntar sobre los problemas del cliente
   - **Minuto 5-13:** Demostración del sistema
   - **Minuto 13-15:** Preguntar si tienen dudas
   - **Minuto 15:** Proponer siguientes pasos
4. Enviar one-pager por email después de la demo

## Paso 9.3: Seguimiento post-demo

1. Dentro de 24 horas, enviar email:
   - "Hola [Nombre], gracias por tu tiempo. Adjunto la información del producto. ¿Agendamos una segunda llamada?"
2. Si no responden en 3 días, llamar por teléfono
3. Si responden positivamente, enviar propuesta comercial

---

# PARTE 10: MEDIR RESULTADOS

## Paso 10.1: Crear dashboard en Google Sheets

1. Ir a: **sheets.google.com**
2. Hacer clic en **"+"** para crear hoja nueva
3. Nombrar: **Dashboard Marketing - 360 IA**
4. Crear estas pestañas:
   - **Métricas Web**
   - **Emails Enviados**
   - **Demos**
   - **Ventas**

## Paso 10.2: Llenar métricas web

1. Ir a la pestaña **"Métricas Web"**
2. Crear tabla:

| Semana | Visits Web | Seguidores LinkedIn | Artículos Publicados | Videos Subidos |
|--------|-----------|-------------------|--------------------|--------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

3. Cada viernes, actualizar:
   - Visits web: ir a GitHub Pages, Settings, Insights
   - Seguidores LinkedIn: ir a LinkedIn, ver seguidores
   - Artículos: contar en el blog
   - Videos: contar en YouTube

## Paso 10.3: Llenar métricas de prospección

1. Ir a la pestaña **"Emails Enviados"**
2. Crear tabla:

| Semana | Emails Enviados | Respuestas | Demos Agendadas |
|--------|----------------|------------|-----------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

---

# PARTE 11: ERRORES COMUNES Y CÓMO SOLUCIONARLOS

## Error 1: "No puedo crear la cuenta en GitHub"
**Solución:**
- Verificar que el email no esté ya registrado
- Usar otro email si es necesario
- Contactar soporte de GitHub

## Error 2: "Mi sitio web no se ve bien en el celular"
**Solución:**
- Verificar que los archivos CSS estén subidos correctamente
- Probar en diferentes navegadores del celular
- Pedir ayuda técnica para ajustar el diseño

## Error 3: "No encuentro el email de verificación"
**Solución:**
- Revisar carpeta de spam
- Esperar 5 minutos
- Solicitar nuevo email de verificación

## Error 4: "No sé cómo usar OBS Studio"
**Solución:**
- Ver tutoriales en YouTube: "cómo usar OBS Studio para grabar pantalla"
- Practicar antes de grabar el video real

## Error 5: "No me responden los emails"
**Solución:**
- Verificar que el email no fue a spam
- Cambiar el asunto del email
- Probar con otro método de contacto (teléfono, LinkedIn)

## Error 6: "No sé cómo buscar empresas"
**Solución:**
- Usar Google: "lista de empresas de [industria] en [país]"
- Usar LinkedIn para buscar contactos
- Preguntar en redes sociales

---

# PARTE 12: CHECKLIST DE VERIFICACIÓN

Antes de dar por terminada cada fase, verificar:

## Fase 1: Fundamentos
- [ ] Dominio registrado y pagado
- [ ] Cuenta en GitHub creada
- [ ] Repositorio creado
- [ ] Archivos subidos correctamente
- [ ] Sitio web publicado y funcionando
- [ ] Logo de empresa se ve bien
- [ ] Logos de productos se ven
- [ ] Formulario de contacto funciona
- [ ] LinkedIn empresa creado
- [ ] Primera publicación en LinkedIn hecha
- [ ] One-pagers convertidos a PDF

## Fase 2: Contenido
- [ ] Blog configurado en WordPress
- [ ] Primer artículo publicado
- [ ] Segundo artículo publicado
- [ ] Tercer artículo publicado
- [ ] OBS Studio instalado
- [ ] Primer video grabado
- [ ] Primer video subido a YouTube
- [ ] Segundo video grabado y subido
- [ ] Tercer video grabado y subido

## Fase 3: Prospección
- [ ] 20 empresas financieras en lista
- [ ] 20 empresas educativas en lista
- [ ] 20 empresas de retail en lista
- [ ] Templates de email preparados
- [ ] 50 emails enviados (primera semana)
- [ ] Primeras demos realizadas
- [ ] Seguimiento a emails realizado

## Fase 4: Escalamiento
- [ ] Dashboard de métricas creado
- [ ] Métricas actualizadas cada viernes
- [ ] Estrategia ajustada según resultados
- [ ] Primer cliente cerrado
- [ ] Primeros $10,000 en revenue

---

# PARTE 13: CONTACTO PARA AYUDA

Si necesitas ayuda con algo técnico, tienes estas opciones:

1. **Para dudas de la estrategia:**
   - Email: [tu-email]
   - Teléfono: [tu-teléfono]

2. **Para dudas técnicas:**
   - Buscar en YouTube tutoriales
   - Usar Google para buscar soluciones
   - Preguntar en foros de programación

3. **Para emergencias:**
   - Llamar por teléfono
   - Enviar WhatsApp

---

---

# PARTE 14: USAR LOS AGENTES DE MARKETING

## ¿Qué son los agentes de marketing?
Los agentes de marketing son herramientas automatizadas que ayudan con diferentes aspectos de tu estrategia de marketing. Puedes invocarlos usando comandos opencode desde tu terminal.

### Cómo invocar cada agente

Para invocar un agente, abre tu terminal y escribe:

```bash
opencode run .opencode/agent/<nombre-del-agente>
```

Los 6 agentes disponibles son:

1. **contenido-social** — Genera publicaciones para redes sociales
   - **Comando:** `opencode run .opencode/agent/contenido-social`
   - **Qué retorna:** Un documento Markdown con varias opciones de publicación para LinkedIn, Twitter y Facebook, incluyendo el texto, hashtags sugeridos y horarios recomendados. Cada publicación está diseñada para uno de los 3 productos (360CollectPlus, EduCore AI 360, Stock360 AI).

2. **busca-clientes** — Busca empresas objetivo
   - **Comando:** `opencode run .opencode/agent/busca-clientes`
   - **Qué retorna:** Una lista de empresas en formato CSV o JSON con nombre, contacto, email, teléfono, industria y tamaño, segmentada por producto (financieras para 360CollectPlus, educativas para EduCore AI 360, retail para Stock360 AI).

3. **califica-leads** — Evalúa leads calificados
   - **Comando:** `opencode run .opencode/agent/califica-leads`
   - **Qué retorna:** Un reporte con el score de calificación de cada lead (Alto, Medio, Bajo) y las razones, basándose en tamaño de empresa, industria, presupuesto y necesidad identificada. También sugiere las siguientes acciones para cada lead.

4. **propuestas** — Escribe propuestas comerciales
   - **Comando:** `opencode run .opencode/agent/propuestas`
   - **Qué retorna:** Una propuesta comercial completa en formato Markdown o PDF, personalizada para el prospecto específico, incluyendo: problema identificado, solución con los 3 productos, beneficios/ROI, inversión sugerida y próximos pasos. El agente utiliza la información del lead calificado para personalizar el contenido.

5. **seguimiento-email** — Redacta emails de seguimiento
   - **Comando:** `opencode run .opencode/agent/seguimiento-email`
   - **Qué retorna:** Una secuencia de emails de seguimiento (3 emails) en formato lista, con el email de introducción, seguimiento #1 (después de 4 días) y seguimiento #2 (después de 8 días), personalizados con el nombre del contacto y la empresa. Incluye sugerencias de cuándo enviar cada uno.

6. **analista-metricas** — Analiza métricas y KPIs
   - **Comando:** `opencode run .opencode/agent/analista-metricas`
   - **Qué retorna:** Un reporte semanal de métricas en formato tabla, incluyendo: visitas web, seguidores nuevos en LinkedIn, emails enviados, respuestas recibidas, demos realizadas, propuestas enviadas y clientes cerrados. También incluye comparación con metas y recomendaciones de acción para la semana siguiente.

### Cómo ver el panel n8n

1. Asegúrate de que n8n esté corriendo en Railway
2. Abre tu navegador web
3. Ve a: `https://<tu-sub>.up.railway.app`
4. Inicia sesión con tus credenciales (usuario: operador, contraseña: la que configuraste)
5. Verás los 5 workflows activos:
   - 01-captura-leads
   - 02-publicacion-linkedin
   - 03-whatsapp-responder
   - 04-prospeccion-outbound
   - 05-reporte-semanal
6. Puedes hacer clic en cada workflow para ver ejecuciones recientes, errores y estadísticas

### Cómo verificar las Google Sheets

1. Ve a: `sheets.google.com`
2. Busca la hoja: **Dashboard Marketing - 360 IA**
3. Verifica estas pestañas:
   - **Métricas Web:** Visitas, fuentes, conversión
   - **Emails Enviados:** Total, respuestas, tasa de apertura
   - **Demos:** Agendadas, realizadas, convertidas
   - **Ventas:** Propuestas enviadas, clientes cerrados, revenue
4. Cada viernes, actualiza los valores con los datos más recientes
5. Si los datos no se actualizan, verifica que los webhooks de n8n estén conectados correctamente

### Solución de problemas básica

| Problema | Solución |
|----------|----------|
| "El agente no responde" | Verifica que opencode esté instalado y que el archivo `.opencode/agent/<nombre>.js` o `.py` exista. Reinicia la terminal. |
| "Error de conexión con n8n" | Verifica que la URL del panel n8n sea correcta y que Railway esté activo. Revisa que los webhooks estén configurados en la landing page. |
| "Los leads no van a Google Sheets" | En n8n, verifica el workflow "01-captura-leads". Revisar la conexión con Google Sheets y los permisos de la API. | 
| "No sé qué comando usar" | Revisa esta Parte 14. Cada agente tiene su comando específico arriba. |
| "Los datos en Google Sheets están obsoletos" | Ejecuta manualmente el workflow "05-reporte-semanal" en el panel n8n, o ejecuta `opencode run .opencode/agent/analista-metricas` para generar un nuevo reporte. |

---

**RECUERDA:** No tienes que hacer todo solo. Si algo no funciona, pedir ayuda. Lo importante es avanzar, no hacerlo perfecto.

**¡ÉXITOS!**
