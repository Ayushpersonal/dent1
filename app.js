/* ==========================================================================
   DENTAL CLINIC AESTHETIC - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initCounters();
  initCaptcha();
});

// Mobile Navbar Navigation Toggle
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

// Accordion Toggle for Why Choose Us
function toggleAccordion(button) {
  const currentItem = button.closest('.accordion-item');
  const allItems = document.querySelectorAll('#why-accordion .accordion-item');

  allItems.forEach(item => {
    if (item !== currentItem) {
      item.classList.remove('active');
    }
  });

  currentItem.classList.toggle('active');
}

// FAQ Accordion Toggle
function toggleFaq(button) {
  const currentItem = button.closest('.faq-item');
  const allItems = document.querySelectorAll('.faq-item');

  allItems.forEach(item => {
    if (item !== currentItem) {
      item.classList.remove('active');
    }
  });

  currentItem.classList.toggle('active');
}

// Stats Counter Animation
function initCounters() {
  const counterElements = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        if (target) {
          animateCounter(el, target);
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => observer.observe(el));
}

function animateCounter(element, target) {
  let current = 0;
  const duration = 1800; // ms
  const stepTime = 30;
  const steps = duration / stepTime;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    if (target === 50000) {
      element.innerText = Math.floor(current / 1000) + 'k+';
    } else if (target === 99) {
      element.innerText = Math.floor(current) + '%';
    } else {
      element.innerText = Math.floor(current) + '+';
    }
  }, stepTime);
}

// Captcha Code Generator
function initCaptcha() {
  const captchaBadge = document.getElementById('captcha-code');
  if (captchaBadge) {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    captchaBadge.innerText = randomCode;
  }
}

// Lead Generation Form Handler
function handleLeadSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('patient-name').value.trim();
  const phone = document.getElementById('patient-phone').value.trim();
  const service = document.getElementById('service-select').value;
  const captchaInput = document.getElementById('captcha-input').value.trim();
  const captchaCode = document.getElementById('captcha-code').innerText.trim();

  if (captchaInput !== captchaCode) {
    showToast('❌ Incorrect verification captcha code. Please try again.');
    initCaptcha();
    return;
  }

  // Success Feedback
  showToast(`✨ Thank you, ${name}! Your consultation request for ${service || 'checkup'} is submitted!`);
  event.target.reset();
  initCaptcha();
}

// Global Booking Modal Functions
function openBookingModal(serviceName = '') {
  const modal = document.getElementById('booking-modal');
  const modalTitle = document.getElementById('modal-title');

  if (modalTitle && serviceName) {
    modalTitle.innerText = `Book ${serviceName}`;
  } else if (modalTitle) {
    modalTitle.innerText = `Book Your Appointment`;
  }

  modal.classList.add('active');
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  modal.classList.remove('active');
}

function handleModalBookingSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('modal-name').value.trim();

  closeBookingModal();
  showToast(`🎉 Appointment booked for ${name}! We sent a confirmation SMS to your phone.`);
  event.target.reset();
}

// Video Testimonial Modal
function openVideoModal(patientName, tag, imgSrc) {
  const modal = document.getElementById('video-modal');
  const nameEl = document.getElementById('vmodal-patient-name');
  const tagEl = document.getElementById('vmodal-tag');
  const imgEl = document.getElementById('vmodal-img');

  if (nameEl) nameEl.innerText = `${patientName}'s Story`;
  if (tagEl) tagEl.innerText = tag;
  if (imgEl) imgEl.src = imgSrc;

  modal.classList.add('active');
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  modal.classList.remove('active');
}

// Service Detail Drawer Trigger
function openServiceDetail(serviceKey) {
  const servicesMap = {
    'aligners': 'Clear Aligners & Braces: Custom 3D aligners offering 2x faster alignment with zero wire discomfort.',
    'implants': 'Dental Implants & Crowns: Swiss titanium implants with 15-year warranty for lifelong smiles.',
    'whitening': 'Laser Whitening: In-clinic procedure lightening teeth up to 8 shades in 45 minutes.',
    'veneers': 'Porcelain Veneers: Ultra-thin ceramic porcelain handcrafted for symmetry and shape perfection.',
    'root-canal': 'Single-Sitting Root Canal: Painless micro-endodontic treatment carried out in 45 mins.',
    'hygiene': 'Preventive Care & Cleaning: Ultrasonic tartar removal and fluoridated protective scaling.'
  };

  const text = servicesMap[serviceKey] || 'Comprehensive aesthetic dental treatment tailored for you.';
  openBookingModal(text.split(':')[0]);
  showToast(`ℹ️ Service details loaded for: ${text.split(':')[0]}`);
}

// Testimonials Marquee Float Controls
function scrollTestimonials(direction) {
  const track = document.getElementById('marquee-track');
  if (track) {
    const style = window.getComputedStyle(track);
    const matrix = new WebKitCSSMatrix(style.transform);
    const currentX = matrix.m41 || 0;
    const shift = direction * 390;
    track.style.animation = 'none';
    track.style.transition = 'transform 0.5s ease';
    track.style.transform = `translateX(${currentX - shift}px)`;

    setTimeout(() => {
      track.style.transition = '';
      track.style.animation = 'marquee 35s linear infinite';
    }, 1500);
  }
}

// FAQ Category Filter Handler
function filterFaqs(category, tabBtn) {
  document.querySelectorAll('.faq-tab').forEach(tab => tab.classList.remove('active'));
  if (tabBtn) tabBtn.classList.add('active');

  const faqItems = document.querySelectorAll('.faq-card-item');
  faqItems.forEach(item => {
    const itemCat = item.getAttribute('data-category');
    if (category === 'all' || itemCat === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Illustrated FAQ Accordion & Search Handlers
function toggleIllustratedFaq(button) {
  const currentItem = button.closest('.faq-accordion-item');
  const allItems = document.querySelectorAll('.faq-accordion-item');

  allItems.forEach(item => {
    if (item !== currentItem) {
      item.classList.remove('active');
      const icon = item.querySelector('.faq-accordion-icon');
      if (icon) icon.innerText = '+';
    }
  });

  const isActive = currentItem.classList.contains('active');
  if (isActive) {
    currentItem.classList.remove('active');
    const icon = currentItem.querySelector('.faq-accordion-icon');
    if (icon) icon.innerText = '+';
  } else {
    currentItem.classList.add('active');
    const icon = currentItem.querySelector('.faq-accordion-icon');
    if (icon) icon.innerText = '−';
  }
}

function handleFaqSearch(input) {
  const query = input.value.toLowerCase().trim();
  const items = document.querySelectorAll('.faq-accordion-item');

  items.forEach(item => {
    const text = item.innerText.toLowerCase();
    if (text.includes(query)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Toast Notification Handler
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  if (toast && toastMsg) {
    toastMsg.innerText = message;
    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
    }, 4500);
  }
}
