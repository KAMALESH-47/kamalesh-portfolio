/* =====================================================
   KAMALESH S — PORTFOLIO JAVASCRIPT
   Interactions, Animations & Functionality
   ===================================================== */

'use strict';

// ──────────────────────────────────────────
// THEME MANAGEMENT
// ──────────────────────────────────────────
const THEME_KEY = 'ks-portfolio-theme';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

// Load saved theme or default dark
(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved || 'dark');
})();

document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

// ──────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────
const navbar = document.getElementById('navbar');

// Scroll-based navbar style
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
  updateActiveNav();
  toggleBackToTop();
}, { passive: true });

// Smooth scroll helper
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function navClick(e, id) {
  e.preventDefault();
  closeMobileMenu();
  scrollToSection(id);
}

// Active nav link updater
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      const id = section.getAttribute('id');
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Mobile menu
let mobileOpen = false;

function toggleMobile() {
  mobileOpen = !mobileOpen;
  const menu = document.getElementById('mobile-menu');
  const burger = document.getElementById('hamburger');
  menu?.classList.toggle('open', mobileOpen);
  burger?.classList.toggle('open', mobileOpen);
}

function closeMobileMenu() {
  mobileOpen = false;
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('open');
}

function mobileNav(id) {
  closeMobileMenu();
  setTimeout(() => scrollToSection(id), 150);
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (mobileOpen && !e.target.closest('#navbar')) {
    closeMobileMenu();
  }
});

// ──────────────────────────────────────────
// BACK TO TOP
// ──────────────────────────────────────────
function toggleBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  if (window.scrollY > 400) {
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
}

// ──────────────────────────────────────────
// SCROLL REVEAL ANIMATIONS
// ──────────────────────────────────────────
function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger animations for siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────
// SKILL BAR ANIMATIONS
// ──────────────────────────────────────────
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct = fill.dataset.pct || '0';
        setTimeout(() => {
          fill.style.width = pct + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(fill => observer.observe(fill));
}

// ──────────────────────────────────────────
// HERO TYPING / COUNTER ANIMATION
// ──────────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    const value = eased * target;

    el.textContent = isFloat ? value.toFixed(1) : Math.floor(value);

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isFloat ? target.toFixed(1) : target;
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  const targets = [8.1, 2, 5];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        if (targets[i] !== undefined) {
          animateCounter(entry.target, targets[i]);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  statNums.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────
// DYNAMIC PROJECTS LOADING
// ──────────────────────────────────────────
const deviconMap = {
  'java': 'devicon-java-plain colored',
  'python': 'devicon-python-plain colored',
  'html': 'devicon-html5-plain colored',
  'html5': 'devicon-html5-plain colored',
  'css': 'devicon-css3-plain colored',
  'css3': 'devicon-css3-plain colored',
  'javascript': 'devicon-javascript-plain colored',
  'js': 'devicon-javascript-plain colored',
  'mysql': 'devicon-mysql-plain colored',
  'git': 'devicon-git-plain colored',
  'github': 'devicon-github-original',
  'eclipse': 'devicon-eclipse-plain colored',
  'vscode': 'devicon-vscode-plain colored',
  'vs code': 'devicon-vscode-plain colored',
  'linux': 'devicon-linux-plain colored'
};

function getFallbackEmoji(title) {
  const t = title.toLowerCase();
  if (t.includes('tourism') || t.includes('travel')) return '✈️';
  if (t.includes('shop') || t.includes('commerce') || t.includes('fashion')) return '🛍️';
  if (t.includes('portfolio') || t.includes('website')) return '🎨';
  return '🚀';
}

function renderTechStack(techArray) {
  let html = '';
  let extras = [];
  techArray.forEach(tech => {
    const key = tech.toLowerCase().trim();
    if (deviconMap[key]) {
      html += `<i class="${deviconMap[key]}" title="${tech}"></i> `;
    } else {
      extras.push(tech);
    }
  });
  if (extras.length > 0) {
    html += `<span class="tech-extra">+ ${extras.join(' & ')}</span>`;
  }
  return html;
}

function renderFeatures(features) {
  if (!features || features.length === 0) return '';
  return `<ul class="project-features">
    ${features.map(f => `<li>${f}</li>`).join('')}
  </ul>`;
}

function renderFooter(liveLink, repoLink, isSelf) {
  let html = `<div class="project-footer">`;
  if (isSelf) {
    html += `<span class="proj-btn proj-btn-primary" style="cursor:default;opacity:0.7">
      <i class="bx bx-check"></i> This Site!
    </span>`;
  } else {
    if (repoLink) {
      html += `<a class="proj-btn proj-btn-primary" href="${repoLink}" target="_blank" rel="noopener">
        <i class="bx bxl-github"></i> Source Code
      </a> `;
    }
    if (liveLink && liveLink !== '#') {
      html += `<a class="proj-btn proj-btn-ghost" href="${liveLink}" target="_blank" rel="noopener">
        <i class="bx bx-link-external"></i> Live Demo
      </a>`;
    }
  }
  html += `</div>`;
  return html;
}

function createProjectCard(proj, index) {
  const isFeatured = proj.isFeatured || proj.featured;
  const featuredClass = isFeatured ? 'project-featured' : '';
  const fallbackEmoji = getFallbackEmoji(proj.title);
  const isSelf = proj.title.toLowerCase().includes('portfolio');
  
  return `
    <article class="project-card ${featuredClass} reveal" id="proj-${index}">
      <div class="project-img-wrap">
        <img src="${proj.imageUrl || proj.image || ''}" alt="${proj.title}" class="project-img"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="project-img-fb" style="display:none">${fallbackEmoji}</div>
        ${isFeatured ? `
        <div class="project-img-overlay">
          <div class="overlay-tags">
            <span class="otag">Featured Project</span>
          </div>
        </div>` : ''}
        ${isSelf ? `
        <div class="project-img-overlay">
          <div class="overlay-tags">
            <span class="otag" style="background:var(--accent)">⭐ You're Here!</span>
          </div>
        </div>` : ''}
      </div>
      <div class="project-body">
        <div class="project-tech-row">
          ${renderTechStack(proj.techStack || [])}
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        ${renderFeatures(proj.features || [])}
        ${renderFooter(proj.liveLink, proj.repoLink, isSelf)}
      </div>
    </article>
  `;
}

async function loadProjects() {
  const container = document.querySelector('.projects-grid');
  if (!container) return;

  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    
    if (data && data.length > 0) {
      container.innerHTML = data.map((proj, index) => createProjectCard(proj, index)).join('');
    }
  } catch (err) {
    console.error('Failed to load projects from API, keeping static markup.', err);
  }
}

// ──────────────────────────────────────────
// CONTACT FORM
// ──────────────────────────────────────────
async function handleFormSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('form-submit-btn');
  const success = document.getElementById('form-success');
  const form = document.getElementById('contact-form');

  const nameVal = document.getElementById('f-name').value;
  const emailVal = document.getElementById('f-email').value;
  const subjectVal = document.getElementById('f-subject').value;
  const messageVal = document.getElementById('f-message').value;

  btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending...';
  btn.disabled = true;

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: nameVal,
        email: emailVal,
        subject: subjectVal,
        message: messageVal
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      btn.innerHTML = '<i class="bx bx-check-circle"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #34c759, #30d158)';

      if (success) {
        success.style.display = 'flex';
        success.style.animation = 'fadeInUp 0.5s ease';
      }

      setTimeout(() => {
        form.reset();
        btn.innerHTML = '<i class="bx bx-send"></i> Send Message';
        btn.disabled = false;
        btn.style.background = '';
        if (success) success.style.display = 'none';
      }, 4000);
    } else {
      throw new Error(data.error || 'Submission failed');
    }
  } catch (err) {
    console.error('Submission error:', err);
    btn.innerHTML = '<i class="bx bx-error-circle"></i> Error Occurred';
    btn.style.background = 'linear-gradient(135deg, #ff3b30, #ff453a)';
    
    setTimeout(() => {
      btn.innerHTML = '<i class="bx bx-send"></i> Send Message';
      btn.disabled = false;
      btn.style.background = '';
    }, 4000);
  }
}

// ──────────────────────────────────────────
// RESUME DOWNLOAD
// ──────────────────────────────────────────
function downloadResume() {
  // Creates a placeholder resume text file for download
  // Replace with actual PDF resume when available
  const content = `KAMALESH S
B.Tech Information Technology Student | Java Full Stack Developer | AI & Web Developer

═══════════════════════════════════════════════════════

CONTACT
Email    : kamaleshsaravanan2006@gmail.com
Phone    : +91 8122351545
Location : Coimbatore, Tamil Nadu, India
GitHub   : https://github.com/KAMALESH-47
LinkedIn : https://www.linkedin.com/in/kamalesh-s

═══════════════════════════════════════════════════════

EDUCATION

• B.Tech Information Technology
  Hindusthan College of Engineering and Technology
  2023 – 2027 | CGPA: 8.1 / 10

• HSC (Science Stream) — 80%
  Government Higher Secondary School, Vellithiruppur
  2022 – 2023

• SSLC — All Passed
  2020 – 2021

═══════════════════════════════════════════════════════

TECHNICAL SKILLS

Programming Languages : Java, Python
Frontend              : HTML5, CSS3
Database              : MySQL
Tools                 : Eclipse IDE, Visual Studio Code
Domain                : AI/ML, Data Science

Soft Skills: Communication, Teamwork, Critical Thinking

═══════════════════════════════════════════════════════

PROJECTS

1. AI-Based Smart Tourism Platform
   Technologies: Java, Python, HTML, CSS, MySQL, AI/ML
   • Personalized travel recommendations
   • Route optimization engine
   • Smart itinerary planning
   • Real-time tourist information

2. Men's Fashion E-Commerce Website
   Technologies: HTML, CSS, Java, MySQL
   • User authentication & account management
   • Shopping cart & checkout
   • Product search & filtering
   • Order management system

═══════════════════════════════════════════════════════

CERTIFICATIONS

• Cloud Computing — NPTEL
• Cyber Security and Privacy — NPTEL
• Introduction to AI — Coursera
• Python for Data Science — NPTEL
• Generative AI for All — Infosys Springboard

═══════════════════════════════════════════════════════

LANGUAGES

• Tamil — Native
• English — Professional

═══════════════════════════════════════════════════════

Currently seeking internship opportunities in:
  ✦ Java Full Stack Development
  ✦ Web Development
  ✦ AI/ML Projects`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Kamalesh_S_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Visual feedback
  const btn = document.getElementById('nav-resume-btn');
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-check"></i> Downloaded!';
    setTimeout(() => { btn.innerHTML = orig; }, 2500);
  }
}

// ──────────────────────────────────────────
// CURSOR GLOW EFFECT (Subtle)
// ──────────────────────────────────────────
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    opacity: 0;
    transition: opacity 0.3s ease;
    background: radial-gradient(circle, rgba(0,113,227,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    will-change: transform;
  `;
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.opacity = '1';
    glow.style.left = mouseX + 'px';
    glow.style.top = mouseY + 'px';
  });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
}

// ──────────────────────────────────────────
// PROJECT CARD TILT EFFECT
// ──────────────────────────────────────────
function initCardTilt() {
  const cards = document.querySelectorAll('.project-card, .cert-card, .service-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ──────────────────────────────────────────
// PARTICLE BACKGROUND (Hero)
// ──────────────────────────────────────────
function initParticles() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
  `;
  hero.querySelector('.hero-bg')?.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const particles = [];
  const NUM = 50;

  function resize() {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < NUM; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
    });
  }

  function getColor() {
    return document.documentElement.getAttribute('data-theme') === 'dark'
      ? '41, 151, 255'
      : '0, 113, 227';
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = getColor();

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    // Draw connections
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${color}, ${(1 - dist / 100) * 0.15})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// ──────────────────────────────────────────
// KEYBOARD SHORTCUTS
// ──────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  // T = toggle theme
  if (e.key === 't' && !e.ctrlKey && !e.metaKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    toggleTheme();
  }
  // Escape = close mobile menu
  if (e.key === 'Escape') closeMobileMenu();
  // R = go to top
  if (e.key === 'r' && !e.ctrlKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// ──────────────────────────────────────────
// SMOOTH HOVER SCALE ON SKILL CATEGORIES
// ──────────────────────────────────────────
function initHoverEffects() {
  // Add ripple to buttons
  document.querySelectorAll('.btn-primary, .btn-secondary, .btn-submit, .btn-resume, .coding-visit').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-anim 0.5s ease-out;
        pointer-events: none;
      `;

      if (!this.style.position || this.style.position === 'static') {
        this.style.position = 'relative';
      }
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple-anim { to { transform: scale(2); opacity: 0; } }`;
  document.head.appendChild(style);
}

// ──────────────────────────────────────────
// INIT ALL
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadProjects().then(() => {
    initCardTilt();
    initReveal();
  });
  
  initSkillBars();
  initCounters();
  initCursorGlow();
  initParticles();
  initHoverEffects();

  // Trigger scroll once to set initial state
  updateActiveNav();
  toggleBackToTop();

  // Re-apply theme to update particle color reference
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    // Particles automatically pick up new theme via getColor()
  });

  console.log('%c⚡ Kamalesh S Portfolio', 'color: #0071e3; font-size: 20px; font-weight: 900;');
  console.log('%cBuilt with ❤️ using HTML, CSS & JavaScript', 'color: #6e6e73; font-size: 12px;');
  console.log('%cTip: Press T to toggle dark/light mode!', 'color: #34c759; font-size: 12px;');
});
