// ==========================================
// AGRO FORTE — FUTURO SUSTENTÁVEL
// script.js — Premium Edition
// ==========================================

(function () {
  'use strict';

  // ── CURSOR PERSONALIZADO ──
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform  = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a,button,.tech-item,.pilar-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });

  // ── BARRA DE PROGRESSO ──
  const progBar = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progBar.style.width = (window.scrollY / total * 100) + '%';
  });

  // ── CANVAS DE PARTÍCULAS ──
  (function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COLORS = ['rgba(57,255,133,0.6)', 'rgba(30,136,229,0.6)', 'rgba(249,168,37,0.4)'];

    function createParticle() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: Math.random()
      };
    }

    particles = Array.from({ length: 90 }, createParticle);

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(46,204,113,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      drawLines();
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  // ── HEADER SCROLL ──
  const header = document.querySelector('header');
  const btnTopo = document.getElementById('btn-topo');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 50);
    btnTopo.classList.toggle('visivel', y > 400);

    // destaca link ativo
    document.querySelectorAll('section[id]').forEach(sec => {
      const top = sec.offsetTop - 90;
      const bot = top + sec.offsetHeight;
      if (y >= top && y < bot) {
        document.querySelectorAll('nav a[href^="#"]').forEach(a => {
          a.classList.toggle('ativo', a.getAttribute('href') === '#' + sec.id);
        });
      }
    });
  });

  // ── BOTÃO TOPO ──
  btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ── MENU MOBILE ──
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('nav');
  menuToggle && menuToggle.addEventListener('click', () => nav.classList.toggle('aberto'));

  // ── ANIMAÇÕES DE ENTRADA ──
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visivel'); revObs.unobserve(e.target); } });
  }, { threshold: 0.1 });

  document.querySelectorAll('.revelar,.revelar-esq,.revelar-dir').forEach(el => revObs.observe(el));

  // ── CONTAGEM ANIMADA ──
  function animCount(el) {
    const target  = parseFloat(el.dataset.target);
    const suffix  = el.dataset.suffix || '';
    const prefix  = el.dataset.prefix || '';
    const decimal = el.dataset.decimal || 0;
    let current = 0;
    const step = target / 80;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = prefix + current.toFixed(decimal).replace('.', ',') + suffix;
      if (current >= target) clearInterval(timer);
    }, 20);
  }

  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animCount(e.target);
        countObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('[data-target]').forEach(el => countObs.observe(el));

  // ── CARDS TECH: RIPPLE CLICK ──
  document.querySelectorAll('.tech-item').forEach(card => {
    card.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect   = card.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        border-radius:50%;background:rgba(57,255,133,0.12);
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY  - rect.top  - size/2}px;
        transform:scale(0);animation:ripple-anim 0.7s ease-out forwards;
        pointer-events:none;
      `;
      card.style.position = 'relative';
      card.style.overflow = 'hidden';
      card.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = '@keyframes ripple-anim{to{transform:scale(2.5);opacity:0;}}';
    document.head.appendChild(s);
  }

  // ── NEWSLETTER ──
  const nlForm    = document.getElementById('nl-form');
  const nlSucesso = document.getElementById('nl-sucesso');
  nlForm && nlForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = this.querySelector('input[type=email]');
    if (!input.value.includes('@')) {
      input.style.borderColor = '#ef5350';
      input.focus();
      return;
    }
    this.style.opacity = '0.4';
    this.style.pointerEvents = 'none';
    setTimeout(() => {
      this.style.display = 'none';
      nlSucesso.style.display = 'block';
    }, 700);
  });

  // ── TYPING HERO ──
  const typingEl = document.getElementById('typing-text');
  const words    = ['Tecnologia', 'Inovação', 'Sustentabilidade', 'Precisão', 'Futuro'];
  let wi = 0, ci = 0, deleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const word = words[wi];
    if (!deleting) {
      typingEl.textContent = word.substring(0, ci + 1);
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
    } else {
      typingEl.textContent = word.substring(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(typeLoop, deleting ? 60 : 90);
  }
  typeLoop();

  // ── TILT SUAVE NOS CARDS ──
  document.querySelectorAll('.tech-item').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const rx = ((e.clientY - cy) / (rect.height / 2)) * 4;
      const ry = ((e.clientX - cx) / (rect.width  / 2)) * -4;
      card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

})();
