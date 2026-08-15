document.addEventListener('DOMContentLoaded', function () {

  // Compute WhatsApp URL once from SITE_CONFIG; fall back to a placeholder so the
  // thank-you / error blocks never ReferenceError if config.js fails to load.
  var waUrl = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.whatsappNumber)
    ? 'https://wa.me/' + SITE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(SITE_CONFIG.whatsappMessage)
    : 'https://wa.me/5210000000000?text=' + encodeURIComponent('Hola 360 IA! Me interesa conocer mas sobre sus soluciones.');

  if (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.whatsappNumber) {
    var wa = document.getElementById('whatsappFloat');
    if (wa) { wa.setAttribute('href', waUrl); }
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      var target = document.querySelector(targetId);
      if (target) {
        var headerHeight = document.querySelector('.header').offsetHeight;
        var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
      // Close mobile menu after click
      document.getElementById('navLinks').classList.remove('active');
    });
  });

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');
  });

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
        headers: { 'Content-Type': 'application/json', 'X-Source': 'landing-page-360ia' },
        body: JSON.stringify(formData)
      })
        .then(function (response) {
          if (!response.ok) { throw new Error('Webhook error'); }
          mostrarExito(formData);
        })
        .catch(function () {
          var mailtoHref = 'mailto:contacto@360iasoftware.com?subject=' +
            encodeURIComponent('Lead: ' + formData.producto + ' - ' + formData.empresa) +
            '&body=' + encodeURIComponent(JSON.stringify(formData, null, 2));
          mostrarError(formData, mailtoHref);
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

  function mostrarExito(formData) {
    var form = document.getElementById('contactForm');
    var wrapper = form.parentElement;
    form.style.display = 'none';
    var gracias = document.createElement('div');
    gracias.className = 'gracias';
    gracias.setAttribute('role', 'alert');
    gracias.setAttribute('aria-live', 'polite');
    gracias.setAttribute('tabindex', '-1');
    gracias.innerHTML = '<h3>¡Gracias, ' + formData.nombre + '!</h3>' +
      '<p>Recibimos tu interés en <strong>' + formData.producto + '</strong>.</p>' +
      '<p>Un especialista te contactará en menos de <strong>24 horas</strong>.</p>' +
      '<a href="' + waUrl + '" class="btn btn-primary">¿Hablamos ya? Escríbenos por WhatsApp</a>';
    wrapper.appendChild(gracias);
    gracias.focus();
    gracias.scrollIntoView({ behavior: 'smooth' });
  }

  function mostrarError(formData, mailtoHref) {
    var form = document.getElementById('contactForm');
    var wrapper = form.parentElement;
    form.style.display = 'none';
    var error = document.createElement('div');
    error.className = 'gracias gracias-error';
    error.setAttribute('role', 'alert');
    error.setAttribute('aria-live', 'assertive');
    error.setAttribute('tabindex', '-1');
    error.innerHTML = '<h3>No pudimos enviar tu mensaje</h3>' +
      '<p>Por favor contáctanos directamente por una de estas opciones:</p>' +
      '<p><a href="' + mailtoHref + '" class="btn">Enviar por tu correo</a></p>' +
      '<p><a href="' + waUrl + '" class="btn btn-primary">Escribir por WhatsApp</a></p>';
    wrapper.appendChild(error);
    error.focus();
    error.scrollIntoView({ behavior: 'smooth' });
  }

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
    // 35% de retención de ~$35 USD matrícula mensual × 12 meses = anual
    document.getElementById('calcEducacionResult').textContent = '+' + formatMoney(Math.round(alumnos * 0.35 * 35 * 12));

    var ventas = parseInt(calcVentas.value, 10);
    document.getElementById('calcVentasVal').textContent = formatMoney(ventas);
    // 15% de ventas fuera de horario capturadas
    document.getElementById('calcVentasResult').textContent = '+' + formatMoney(Math.round(ventas * 0.15));
  }

  if (calcCartera) {
    calcCartera.addEventListener('input', actualizarCalculadoras);
    calcAlumnos.addEventListener('input', actualizarCalculadoras);
    calcVentas.addEventListener('input', actualizarCalculadoras);
    actualizarCalculadoras();
  }

});
