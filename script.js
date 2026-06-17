/* ============================================
   AADITYA AGARWAL — PORTFOLIO
   日本語 CYBERPUNK × PIXEL GAME INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // RAIN / MATRIX PARTICLE CANVAS
  // ============================================
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rainDrops = [];
  let animationId;
  let mouseX = -1000;
  let mouseY = -1000;
  let time = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // Sakura pink / cyan particles
  const colors = [
    { r: 255, g: 62, b: 138, label: 'sakura' },
    { r: 0, g: 229, b: 255, label: 'cyan' },
    { r: 157, g: 78, b: 221, label: 'violet' },
    { r: 46, g: 255, b: 200, label: 'mint' },
  ];

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.05;
      this.baseOpacity = this.opacity;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.pulse = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += 0.015;
      this.opacity = this.baseOpacity + Math.sin(this.pulse) * 0.1;

      // Mouse interaction
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        this.opacity = Math.min(0.8, this.baseOpacity + (1 - dist / 150) * 0.5);
      }

      if (this.x < -5) this.x = canvas.width + 5;
      if (this.x > canvas.width + 5) this.x = -5;
      if (this.y < -5) this.y = canvas.height + 5;
      if (this.y > canvas.height + 5) this.y = -5;
    }

    draw() {
      const { r, g, b } = this.color;
      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.08})`;
      ctx.fill();
      // Core
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Cyberpunk rain drops
  class RainDrop {
    constructor() { this.reset(); }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * -canvas.height;
      this.length = Math.random() * 15 + 5;
      this.speed = Math.random() * 2 + 1;
      this.opacity = Math.random() * 0.08 + 0.02;
      this.color = Math.random() > 0.5
        ? `rgba(255, 62, 138, ${this.opacity})`
        : `rgba(0, 229, 255, ${this.opacity})`;
    }

    update() {
      this.y += this.speed;
      if (this.y > canvas.height + 20) this.reset();
    }

    draw() {
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x, this.y + this.length);
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }

  function initParticles() {
    particles = [];
    rainDrops = [];
    const pCount = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 100);
    for (let i = 0; i < pCount; i++) particles.push(new Particle());
    // Rain
    const rCount = Math.min(Math.floor(canvas.width / 15), 80);
    for (let i = 0; i < rCount; i++) {
      const drop = new RainDrop();
      drop.y = Math.random() * canvas.height; // Spread initially
      rainDrops.push(drop);
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const opacity = (1 - dist / 100) * 0.06;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255, 62, 138, ${opacity})`;
          ctx.lineWidth = 0.4;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    time++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rain
    rainDrops.forEach(d => { d.update(); d.draw(); });

    // Particles
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();

    animationId = requestAnimationFrame(animate);
  }

  resizeCanvas();
  initParticles();
  animate();

  window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
  document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });


  // ============================================
  // 3D TILT ON CARDS
  // ============================================
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;

      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
      card.style.boxShadow = `
        ${rotateY * -1.5}px ${rotateX * 1.5}px 25px rgba(255, 62, 138, 0.06),
        0 0 30px rgba(255, 62, 138, 0.03)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) scale(1)';
      card.style.boxShadow = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.08s ease, box-shadow 0.08s ease';
    });
  });


  // ============================================
  // TYPEWRITER — CYBERPUNK TERMINAL
  // ============================================
  const typewriterEl = document.getElementById('typewriterText');
  const phrases = [
    'class AadityaAgarwal extends AIEngineer {',
    'const mission = "build intelligent systems";',
    'stack = [Python, React, Node, LLMOps]',
    'status: seeking_next_adventure()',
    'certified: MCP | AI_Fluency | Web_Dev',
    'location: India // open to remote'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 55;

  function typeWriter() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      typewriterEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 25;
    } else {
      typewriterEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 50 + Math.random() * 30;
    }

    if (!isDeleting && charIndex === current.length) {
      typeSpeed = 2500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeWriter, typeSpeed);
  }

  setTimeout(typeWriter, 1200);


  // ============================================
  // NAVBAR
  // ============================================
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  function updateNav() {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 50);

    let currentSection = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (scrollY >= top && scrollY < top + section.offsetHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();


  // ============================================
  // HAMBURGER
  // ============================================
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
  });

  navOverlay.addEventListener('click', closeMenu);
  navLinksContainer.querySelectorAll('a').forEach(l => l.addEventListener('click', closeMenu));


  // ============================================
  // SCROLL REVEAL
  // ============================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));


  // ============================================
  // SKILL BARS
  // ============================================
  const skillBars = document.querySelectorAll('.skill-item-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const idx = Array.from(bar.closest('.skill-items').children).indexOf(bar.closest('.skill-item'));
        setTimeout(() => {
          bar.style.width = bar.getAttribute('data-width');
        }, idx * 120);
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => skillObserver.observe(bar));


  // ============================================
  // SMOOTH SCROLL
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 80,
          behavior: 'smooth'
        });
      }
    });
  });


  // ============================================
  // PARALLAX ORBS
  // ============================================
  const orbs = document.querySelectorAll('.hero-orb');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    orbs.forEach((orb, i) => {
      orb.style.transform = `translateY(${sy * (0.08 + i * 0.04)}px)`;
    });
  }, { passive: true });


  // ============================================
  // KANJI WATERMARK PARALLAX
  // ============================================
  const kanjiElements = document.querySelectorAll('.kanji-watermark');
  window.addEventListener('scroll', () => {
    kanjiElements.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      const offset = (rect.top / window.innerHeight) * 30;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });


  // ============================================
  // CURSOR GLOW (SAKURA)
  // ============================================
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 250px;
    height: 250px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 62, 138, 0.03) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    will-change: left, top;
    transition: opacity 0.3s;
  `;
  document.body.appendChild(cursorGlow);

  let cursorRaf;
  document.addEventListener('mousemove', (e) => {
    if (cursorRaf) cancelAnimationFrame(cursorRaf);
    cursorRaf = requestAnimationFrame(() => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  });


  // ============================================
  // CONTACT FORM
  // ============================================
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('formSubmit');
    const original = btn.innerHTML;

    btn.innerHTML = '<span class="btn-icon">✓</span> SENT!';
    btn.style.background = 'linear-gradient(135deg, #2effc8, #00cc99)';
    btn.style.boxShadow = '0 0 25px rgba(46, 255, 200, 0.3)';

    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.style.boxShadow = '';
      contactForm.reset();
    }, 3000);
  });


  // ============================================
  // REDUCE MOTION
  // ============================================
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cancelAnimationFrame(animationId);
    revealElements.forEach(el => el.classList.add('visible'));
    skillBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width');
      bar.style.transition = 'none';
    });
    cursorGlow.style.display = 'none';
  }

});
