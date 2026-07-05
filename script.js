// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      animateOnScroll.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation classes to elements
const animElements = document.querySelectorAll(
  '.room-card, .amenity-card, .review-card, .gallery-item, .about-image, .about-text, .contact-info, .contact-form-wrap'
);

animElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i % 3 * 0.1}s, transform 0.6s ease ${i % 3 * 0.1}s`;
  animateOnScroll.observe(el);
});

// CSS for visible state
const style = document.createElement('style');
style.textContent = `
  .visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

// ===== CONTACT FORM → WHATSAPP =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const room = document.getElementById('room').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !checkin || !checkout || !room) {
    alert('Mohon lengkapi data yang diperlukan.');
    return;
  }

  // Format dates
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return d.toLocaleDateString('id-ID', options);
  };

  let waText = `Halo Homestay Kasasafi, saya ingin memesan kamar.\n\n`;
  waText += `Nama: ${name}\n`;
  waText += `Check-in: ${formatDate(checkin)}\n`;
  waText += `Check-out: ${formatDate(checkout)}\n`;
  waText += `Tipe Kamar: ${room}\n`;

  if (message) {
    waText += `\nCatatan: ${message}`;
  }

  const waUrl = `https://wa.me/6281233838705?text=${encodeURIComponent(waText)}`;
  window.open(waUrl, '_blank');
});

// ===== COUNTER ANIMATION FOR HERO STATS =====
function animateCounter(element, target, suffix = '') {
  const isDecimal = target % 1 !== 0;
  const duration = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (isDecimal) {
      element.textContent = current.toFixed(1) + suffix;
    } else {
      element.textContent = Math.floor(current) + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (isDecimal) {
        element.textContent = target.toFixed(1) + suffix;
      } else {
        element.textContent = target + suffix;
      }
    }
  }

  requestAnimationFrame(update);
}

// Trigger counters when hero stats come into view
const heroStats = document.querySelector('.hero-stats');
let countersAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersAnimated) {
      countersAnimated = true;
      const statNumbers = document.querySelectorAll('.stat-number');
      animateCounter(statNumbers[0], 4.7);
      animateCounter(statNumbers[1], 16, '+');
      animateCounter(statNumbers[2], 3);
      // 24/7 stays static
    }
  });
}, { threshold: 0.5 });

if (heroStats) {
  statsObserver.observe(heroStats);
}

// ===== NAV TOGGLE ACTIVE STATE (X icon) =====
const navToggleStyle = document.createElement('style');
navToggleStyle.textContent = `
  .nav-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  .nav-toggle.active span:nth-child(2) {
    opacity: 0;
  }
  .nav-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }
`;
document.head.appendChild(navToggleStyle);
