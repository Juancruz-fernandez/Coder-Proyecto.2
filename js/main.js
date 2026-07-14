// ==========================================
// MAIN JS - Elite Point Basketball Academy
// ==========================================

document.addEventListener('DOMContentLoaded', function () {

  // ========== NAVBAR SCROLL EFFECT ==========
  const navbar = document.querySelector('.navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll();

  // ========== BACK TO TOP BUTTON ==========
  const backToTop = document.querySelector('.back-to-top');

  function handleBackToTop() {
    if (window.scrollY > 300) {
      backToTop.classList.add('active');
    } else {
      backToTop.classList.remove('active');
    }
  }

  window.addEventListener('scroll', handleBackToTop);

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ========== ACTIVE NAV LINK ==========
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    const linkPage = href.split('/').pop();

    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ========== FORM SUBMISSION ==========
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const nombre = document.getElementById('nombre').value;

      // Show success message
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = '¡Enviado!';
      submitBtn.style.backgroundColor = '#28a745';
      submitBtn.style.borderColor = '#28a745';

      setTimeout(function () {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ========== CLOSE MOBILE NAV ON LINK CLICK ==========
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navItems = document.querySelectorAll('.nav-link');

  navItems.forEach(function (item) {
    item.addEventListener('click', function () {
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // ========== SCROLL REVEAL ANIMATION ==========
  function revealOnScroll() {
    const elements = document.querySelectorAll('.benefit-card, .program-card, .facility-card, .value-card, .team-card, .info-card, .equipment-item');

    elements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight - 100) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  // Set initial state for animated elements
  const animateElements = document.querySelectorAll('.benefit-card, .program-card, .facility-card, .value-card, .team-card, .info-card, .equipment-item');

  animateElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
  });

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

});
