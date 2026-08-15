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

  // Contact form submission
  var contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var formData = {
      nombre: document.getElementById('nombre').value,
      email: document.getElementById('email').value,
      empresa: document.getElementById('empresa').value,
      producto: document.getElementById('producto').value,
      mensaje: document.getElementById('mensaje').value
    };

    console.log('Formulario enviado:', formData);

    alert('¡Gracias, ' + formData.nombre + '! Hemos recibido tu mensaje sobre ' + formData.producto + '. Nos pondremos en contacto contigo pronto.');

    contactForm.reset();
  });

});
