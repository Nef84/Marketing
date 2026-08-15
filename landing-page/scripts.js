document.addEventListener('DOMContentLoaded', function () {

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

});
