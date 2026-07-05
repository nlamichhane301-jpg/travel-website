// Basic interactivity: smooth scrolling and newsletter handling
document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Newsletter submit handler (demo-only)
  var form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (input && input.checkValidity()) {
        var email = input.value;
        // Demo: replace with real submission logic
        alert('Thanks for subscribing: ' + email);
        input.value = '';
      } else {
        input.reportValidity();
      }
    });
  }
});
