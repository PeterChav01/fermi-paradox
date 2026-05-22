/* ================================
   BLOQUE 1: SETUP
================================ */
gsap.registerPlugin(ScrollTrigger);


/* ================================
   BLOQUE 2: CURSOR PERSONALIZADO
================================ */
const cursor      = document.getElementById('custom-cursor');
const cursorTrail = document.getElementById('cursor-trail');

let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
  cursorTrail.style.left = mouseX + 'px';
  cursorTrail.style.top  = mouseY + 'px';
});

// Escalar la mira al pasar sobre elementos interactivos
document.querySelectorAll('a, .card, .nav-dot, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursor, {
      scale: 1.6,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true
    });
    gsap.to(cursorTrail, {
      scale: 0.6,
      opacity: 0.8,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursor, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true
    });
    gsap.to(cursorTrail, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// Ocultar cursor cuando sale de la ventana
document.addEventListener('mouseleave', () => {
  gsap.to([cursor, cursorTrail], { opacity: 0, duration: 0.3 });
});
document.addEventListener('mouseenter', () => {
  gsap.to([cursor, cursorTrail], { opacity: 1, duration: 0.3 });
});


/* ================================
   AUDIO CONTROL
   Los navegadores bloquean autoplay.
   El usuario debe interactuar primero
   (click) para que el audio funcione.
================================ */
const audio       = document.getElementById('bg-audio');
const audioBtn    = document.getElementById('audio-toggle');
const audioIcon   = document.getElementById('audio-icon');
const audioLabel  = document.getElementById('audio-label');

// Volumen bajo — es ambiental, no debe distraer
audio.volume = 0.25;

let audioPlaying = false;

audioBtn.addEventListener('click', () => {
  if (!audioPlaying) {
    audio.play()
      .then(() => {
        audioPlaying = true;
        audioBtn.classList.add('playing');
        audioIcon.textContent  = '♫';
        audioLabel.textContent = 'music on';
        // Fade in suave
        audio.volume = 0;
        gsap.to(audio, { volume: 0.25, duration: 2 });
      })
      .catch(err => console.log('Audio bloqueado por el navegador:', err));
  } else {
    // Fade out antes de pausar
    gsap.to(audio, {
      volume: 0,
      duration: 1.5,
      onComplete: () => {
        audio.pause();
        audioPlaying = false;
        audioBtn.classList.remove('playing');
        audioIcon.textContent  = '♪';
        audioLabel.textContent = 'music off';
      }
    });
  }
});


/* ================================
   BLOQUE 3: BARRA DE PROGRESO
================================ */
const progressBar = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});


/* ================================
   BLOQUE 4: NAVEGACIÓN ACTIVA
================================ */
const sections = document.querySelectorAll('.section');
const navDots  = document.querySelectorAll('.nav-dot');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Quitar active de todos
      navDots.forEach(d => d.classList.remove('active'));
      // Encontrar el dot que corresponde a esta sección
      const id = entry.target.id;
      const activeDot = document.querySelector(`.nav-dot[href="#${id}"]`);
      if (activeDot) activeDot.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


/* ================================
   BLOQUE 5: STARFIELD GLOBAL
================================ */
function createStarfield(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();

  const stars = [];
  for (let i = 0; i < 320; i++) {
    stars.push({
      x:         Math.random() * canvas.width,
      y:         Math.random() * canvas.height,
      radius:    Math.random() * 1.6 + 0.2,
      opacity:   Math.random(),
      speed:     Math.random() * 0.35 + 0.04,
      direction: Math.random() > 0.5 ? 1 : -1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      star.opacity += star.speed * star.direction * 0.01;
      if (star.opacity >= 1 || star.opacity <= 0.05) star.direction *= -1;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', resize);
}

createStarfield('bg-starfield');


/* ================================
   BLOQUE 6: TITLE SCREEN
================================ */
const titleTL = gsap.timeline({ delay: 0.4 });

titleTL
  .fromTo('.title-subtitle',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
  )
  .fromTo('.main-title',
    { opacity: 0, y: 40, scale: 0.95 },
    { opacity: 1, y: 0, scale: 1, duration: 1.6, ease: 'power3.out' },
    '+=0.1'
  )
  .fromTo('.title-tagline',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
    '-=0.6'
  )
  .fromTo('.title-divider',
    { opacity: 0, width: '0px' },
    { opacity: 1, width: '200px', duration: 1.2, ease: 'power2.inOut' },
    '+=0.2'
  )
  .fromTo('.title-scroll-hint',
    { opacity: 0 },
    { opacity: 0.5, duration: 1 },
    '+=0.3'
  );


/* ================================
   BLOQUE 7: INTRO
================================ */
const introTL = gsap.timeline({
  scrollTrigger: {
    trigger: '#intro',
    start: 'top 70%'
  }
});

introTL
  .fromTo('.intro-text p:nth-child(1)',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
  )
  .fromTo('.intro-text p:nth-child(2)',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
    '+=0.3'
  )
  .fromTo('.intro-text p:nth-child(3)',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
    '+=0.3'
  )
  .fromTo('.intro-text h1',
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 2, ease: 'power3.out' },
    '+=0.6'
  );


/* ================================
   BLOQUE 8: SCROLL ANIMATIONS
================================ */

// --- #question ---
gsap.fromTo('#question .content',
  { opacity: 0, x: -50 },
  { opacity: 1, x: 0, duration: 1.1, ease: 'power2.out',
    scrollTrigger: { trigger: '#question', start: 'top 75%' }
  }
);

gsap.fromTo('#question img',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
    scrollTrigger: { trigger: '#question img', start: 'top 90%' }
  }
);


// --- #math — CRÍTICO: animar stat-block y math-text por separado ---
gsap.fromTo('.stat-block',
  { opacity: 0, y: 20 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '#math', start: 'top 75%' }
  }
);

// Animar el texto de math completamente separado del contador
gsap.fromTo('.math-text',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1, ease: 'power2.out',
    scrollTrigger: { trigger: '.math-text', start: 'top 80%' }
  }
);

gsap.fromTo('.drake-equation',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1, ease: 'power2.out',
    scrollTrigger: { trigger: '.drake-equation', start: 'top 82%' }
  }
);

gsap.fromTo('#math img',
  { opacity: 0, scale: 0.97 },
  { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out',
    scrollTrigger: { trigger: '#math img', start: 'top 85%' }
  }
);

// Contador — objeto auxiliar aislado
const statEl = document.querySelector('.stat-number');
if (statEl) {
  const counter = { value: 0 };
  gsap.to(counter, {
    value: 400000000000,
    duration: 7,
    ease: 'power1.out',
    scrollTrigger: { trigger: '.stat-block', start: 'top 75%' },
    onUpdate() {
      // textContent en vez de innerHTML — más eficiente, no dispara reflow
      statEl.textContent = Math.round(counter.value).toLocaleString();
    }
  });
}


// --- #silence ---
gsap.fromTo('#silence .content > p',
  { opacity: 0, y: 20 },
  { opacity: 1, y: 0, duration: 1, stagger: 0.4, ease: 'power2.out',
    scrollTrigger: { trigger: '#silence', start: 'top 75%' }
  }
);

gsap.fromTo('.signal-text',
  { opacity: 0, y: 15 },
  { opacity: 1, y: 0, duration: 1.1, stagger: 1, ease: 'power1.out',
    scrollTrigger: { trigger: '.wow-signal', start: 'top 80%' }
  }
);

gsap.fromTo('.signal-code',
  { opacity: 0, scale: 1.5 },
  { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.7)',
    scrollTrigger: { trigger: '.signal-code', start: 'top 85%' }
  }
);

gsap.fromTo('#silence img',
  { opacity: 0 },
  { opacity: 1, duration: 1.5, ease: 'power1.inOut',
    scrollTrigger: { trigger: '#silence img', start: 'top 90%' }
  }
);

gsap.fromTo('#silence .subsection',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1, ease: 'power2.out',
    scrollTrigger: { trigger: '#silence .subsection', start: 'top 82%' }
  }
);


// --- #hypotheses — cada card con su propio trigger ---
gsap.utils.toArray('.card').forEach((card) => {
  gsap.fromTo(card,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 88%' }
    }
  );
});

// Imágenes de hipótesis — cada una con su propio trigger
gsap.utils.toArray('.hyp-figure img').forEach((img) => {
  gsap.fromTo(img,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: img, start: 'top 90%' }
    }
  );
});


// --- #great-filter ---
gsap.fromTo('#great-filter .content > p:first-of-type',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1, ease: 'power2.out',
    scrollTrigger: { trigger: '#great-filter', start: 'top 75%' }
  }
);

gsap.fromTo('#great-filter .wide-img',
  { opacity: 0, scale: 0.97 },
  { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out',
    scrollTrigger: { trigger: '#great-filter .wide-img', start: 'top 85%' }
  }
);

gsap.utils.toArray('.filter-item').forEach((item) => {
  gsap.fromTo(item,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: { trigger: item, start: 'top 88%' }
    }
  );
});

gsap.utils.toArray('.filter-conclusion').forEach((el) => {
  gsap.fromTo(el,
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 1, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

gsap.utils.toArray('#great-filter .subsection').forEach((sub) => {
  gsap.fromTo(sub,
    { opacity: 0, y: 35 },
    { opacity: 1, y: 0, duration: 1, ease: 'power2.out',
      scrollTrigger: { trigger: sub, start: 'top 82%' }
    }
  );
});

gsap.utils.toArray('#great-filter img').forEach((img) => {
  gsap.fromTo(img,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out',
      scrollTrigger: { trigger: img, start: 'top 90%' }
    }
  );
});


// --- #implication ---
gsap.utils.toArray('.impl-item').forEach((item, index) => {
  const horror = item.querySelector('.impl-horror');

  // Timeline por cada item
  const itemTL = gsap.timeline({
    scrollTrigger: {
      trigger: item,
      start: 'top 85%'
    }
  });

  // 1. El item completo aparece desde la izquierda
  itemTL.fromTo(item,
    { opacity: 0, x: -60 },
    { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
  )
  // 2. Flash de color barre el fondo
  .add(() => {
    item.classList.add('flash');
    setTimeout(() => item.classList.remove('flash'), 700);
  }, '-=0.1')
  // 3. El texto de horror aparece con un flash
  .fromTo(horror,
    { opacity: 0, scale: 1.15, color: '#ffffff' },
    {
      opacity: 1,
      scale: 1,
      color: '#ef5350',
      duration: 0.5,
      ease: 'power2.out'
    },
    '+=0.2'
  );
});

// --- #closing — timeline encadenado ---
const closingTL = gsap.timeline({
  scrollTrigger: {
    trigger: '#closing',
    start: 'top 65%'
  }
});

// Seleccionar todos los párrafos Y el h2 final en orden
const closingLines = document.querySelectorAll(
  '.closing-text p, .closing-text .final-answer'
);

closingLines.forEach((line, index) => {
  closingTL.fromTo(line,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' },
    index === 0 ? '0' : '+=0.5'  // primera inmediata, las demás encadenadas
  );
});


/* ================================
   BLOQUE 9: PARALLAX EN IMÁGENES
   Las imágenes se mueven más lento que el scroll
   creando sensación de profundidad
================================ */
gsap.utils.toArray('.parallax-img').forEach((img) => {
  gsap.to(img, {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: {
      trigger: img,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true  // scrub=true sincroniza la animación con el scroll exactamente
    }
  });
});