const nav = document.querySelector('.nav-wrap');
const menu = document.getElementById('menuBtn');
const links = document.getElementById('navLinks');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

menu?.addEventListener('click', () => {
  const isOpen = links?.classList.toggle('open');
  if (menu) {
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }
});

links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  if (menu) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
  }
}));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => {
  if (reduceMotion) {
    el.classList.add('visible');
  } else {
    io.observe(el);
  }
});

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const glow = document.querySelector('.cursor-glow');
if (glow && matchMedia('(pointer:fine)').matches && !reduceMotion) {
  window.addEventListener('pointermove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

const visual = document.querySelector('.hero-visual');
const card = document.querySelector('.core-card');
if (visual && card && matchMedia('(pointer:fine)').matches && !reduceMotion) {
  let frame = null;
  const updateCard = (x, y) => {
    card.style.transform = `perspective(1200px) rotateY(${x * 7 - 4}deg) rotateX(${-y * 5 + 1}deg) translateY(-2px)`;
  };

  visual.addEventListener('pointermove', (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      updateCard(x, y);
    });
  });

  visual.addEventListener('pointerleave', () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
    }
    card.style.transform = 'perspective(1200px) rotateY(-6deg) rotateX(2deg)';
  });
}

