/*
 * Converted from the original React + Framer Motion logic to lightweight
 * vanilla JavaScript. Handles header behaviour, mobile navigation, entry
 * animations, and the decorative particle system used in the hero section.
 */

const HEADER_SCROLL_THRESHOLD = 20;

function initHeaderInteractions() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.site-header__mobile-toggle');
  const mobileNav = document.getElementById('site-nav-mobile');

  if (!header || !toggle || !mobileNav) return;

  const setHeaderState = () => {
    header.dataset.scrolled = window.scrollY > HEADER_SCROLL_THRESHOLD;
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    if (expanded) {
      mobileNav.hidden = true;
    } else {
      mobileNav.hidden = false;
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.setAttribute('tabindex', '0');
      });
    }
  });

  mobileNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }
  });
}

function initSmoothAnchors() {
  const localPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('a[href^="#"], a[href$=".html#home"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const link = event.currentTarget;
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          const offset = document.querySelector('.site-header')?.offsetHeight || 0;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      } else if (href.includes('#')) {
        const [page, id] = href.split('#');
        if (page === localPath) {
          const target = document.getElementById(id);
          if (target) {
            event.preventDefault();
            const offset = document.querySelector('.site-header')?.offsetHeight || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      }
    });
  });
}

function initIntersectionAnimations() {
  document.body.classList.add('animate-ready');
  const animatedNodes = document.querySelectorAll('[data-animate]');
  if (!animatedNodes.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const delayAttr = target.getAttribute('data-animate-delay');
          const delay = delayAttr ? Number(delayAttr) : 0;
          setTimeout(() => target.classList.add('is-visible'), delay);
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.2 }
  );

  animatedNodes.forEach((node) => observer.observe(node));
}

function createDroplet(container, options) {
  const droplet = document.createElement('div');
  droplet.className = 'hero-droplet';
  droplet.style.width = `${options.size}px`;
  droplet.style.height = `${options.size}px`;
  droplet.style.left = options.left;
  droplet.style.top = options.top;
  droplet.style.animationDelay = `${options.delay}s`;
  container.appendChild(droplet);
}

function createBubble(container) {
  const bubble = document.createElement('div');
  bubble.className = 'hero-bubble';
  const size = Math.random() * 8 + 4;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${Math.random() * 100}%`;
  bubble.style.top = `${Math.random() * 100}%`;
  bubble.style.setProperty('--bubble-duration', `${Math.random() * 3 + 2}s`);
  bubble.style.animationDelay = `${Math.random() * 2}s`;
  container.appendChild(bubble);
}

function initHeroParticles() {
  const dropletContainer = document.querySelector('[data-droplet-container]');
  const bubbleContainer = document.querySelector('[data-bubble-container]');

  if (dropletContainer) {
    const droplets = [
      { size: 64, left: '10%', top: '15%', delay: 0 },
      { size: 48, left: '85%', top: '20%', delay: 0.5 },
      { size: 40, left: '75%', top: '35%', delay: 1 },
      { size: 56, left: '15%', top: '70%', delay: 0.8 },
      { size: 32, left: '90%', top: '60%', delay: 1.2 },
      { size: 48, left: '5%', top: '45%', delay: 0.3 }
    ];
    droplets.forEach((config) => createDroplet(dropletContainer, config));
  }

  if (bubbleContainer) {
    for (let i = 0; i < 30; i += 1) {
      createBubble(bubbleContainer);
    }
  }
}

function initCurrentYear() {
  const target = document.querySelector('[data-current-year]');
  if (target) {
    target.textContent = String(new Date().getFullYear());
  }
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    if (!(formElement instanceof HTMLFormElement)) return;

    const formData = new FormData(formElement);
    const name = formData.get('name') || 'friend';
    window.alert(`Thank you, ${String(name)}! Our customer care team will reach out shortly.`);
    formElement.reset();
  });
}

function initBrandLink() {
  const brand = document.querySelector('[data-scroll-link]');
  if (!brand) return;

  brand.addEventListener('click', () => {
    const href = brand.getAttribute('data-scroll-link');
    if (!href) return;
    const [page, hash] = href.split('#');
    const current = window.location.pathname.split('/').pop();
    if (!page || page === current) {
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          const offset = document.querySelector('.site-header')?.offsetHeight || 0;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderInteractions();
  initSmoothAnchors();
  initIntersectionAnimations();
  initHeroParticles();
  initCurrentYear();
  initContactForm();
  initBrandLink();
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  if (username && password) {
      // Show loading state
      const loginBtn = document.querySelector('.login-btn');
      const originalText = loginBtn.textContent;
      loginBtn.textContent = 'Logging in...';
      loginBtn.disabled = true;
      
      setTimeout(() => {
          alert('Login successful!');
          loginBtn.textContent = originalText;
          loginBtn.disabled = false;
      }, 1000);
  } else {
      alert('Please fill in both username and password');
  }
});

document.querySelector('.create-account-btn').addEventListener('click', function() {
  alert('Redirecting to account creation...');
});

document.querySelector('.forgot-password').addEventListener('click', function(e) {
  e.preventDefault();
  alert('Redirecting to password recovery...');
});