/* =============================================
   RevUp Garage — script.js
============================================= */

'use strict';

// ─── NAVBAR SCROLL ───────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ─── HAMBURGER MENU ──────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── SMOOTH SCROLL for nav links ─────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── SCROLL REVEAL ───────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

// ─── ANIMATED COUNTERS ───────────────────────
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString('en-IN');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN');
  }
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');
let countersTriggered = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersTriggered) {
        countersTriggered = true;
        statNums.forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          animateCounter(el, target);
        });
        counterObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

if (statNums.length > 0) counterObserver.observe(statNums[0]);

// ─── BACK TO TOP BUTTON ──────────────────────
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
});

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── ACTIVE NAV LINK ON SCROLL ───────────────
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-link:not(.nav-cta)');

function setActiveNav() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinksList.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--orange)';
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });

// ─── CONTACT FORM ────────────────────────────
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn     = contactForm.querySelector('.btn');
    const btnText = contactForm.querySelector('.btn-text');
    const loader  = contactForm.querySelector('.btn-loader');

    // Show loading state
    btn.disabled = true;
    if (btnText) btnText.hidden = true;
    if (loader)  loader.hidden  = false;

    // Simulate async submission (replace with real API call)
    setTimeout(() => {
      btn.disabled = false;
      if (btnText) btnText.hidden = false;
      if (loader)  loader.hidden  = true;
      contactForm.reset();
      if (formSuccess) {
        formSuccess.hidden = false;
        setTimeout(() => { formSuccess.hidden = true; }, 5000);
      }
    }, 1500);
  });
}

// ─── TICKER PAUSE ON HOVER ───────────────────
const ticker = document.querySelector('.ticker');
if (ticker) {
  ticker.addEventListener('mouseenter', () => {
    ticker.style.animationPlayState = 'paused';
  });
  ticker.addEventListener('mouseleave', () => {
    ticker.style.animationPlayState = 'running';
  });
}

// ─── GALLERY LIGHTBOX (Simple) ───────────────
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:9999;
      background:rgba(0,0,0,0.92); backdrop-filter:blur(8px);
      display:flex; align-items:center; justify-content:center;
      cursor:zoom-out; padding:20px;
      animation: fadeIn 0.3s ease;
    `;

    const bigImg = document.createElement('img');
    bigImg.src = img.src.replace('w=600','w=1200').replace('w=800','w=1400');
    bigImg.style.cssText = `
      max-width:90vw; max-height:90vh;
      object-fit:contain; border-radius:12px;
      box-shadow:0 20px 80px rgba(0,0,0,0.8);
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
      position:absolute; top:24px; right:28px;
      background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2);
      color:#fff; width:44px; height:44px; border-radius:50%;
      font-size:1.1rem; cursor:pointer;
      transition:background 0.2s;
    `;
    closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = 'var(--orange)'; });
    closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = 'rgba(255,255,255,0.1)'; });

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from{opacity:0} to{opacity:1} }`;
    document.head.appendChild(style);

    overlay.appendChild(bigImg);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const closeLightbox = () => {
      overlay.remove();
      style.remove();
      document.body.style.overflow = '';
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === closeBtn) closeLightbox();
    });
    document.addEventListener('keydown', function handler(e) {
      if (e.key === 'Escape') { closeLightbox(); document.removeEventListener('keydown', handler); }
    });
  });
});

// ─── INIT ────────────────────────────────────
console.log('%cRevUp Garage 🔧 Built by Velora Web Tech', 
  'color:#ff6b00; font-family:monospace; font-size:14px; font-weight:bold;');