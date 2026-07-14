document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     1. AÑO EN EL FOOTER
     ========================================================= */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* =========================================================
     2. TEMA CLARO / OSCURO
     ========================================================= */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  const savedTheme = localStorage.getItem('portfolio-theme');

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
  }

  applyTheme(savedTheme || 'dark');

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  /* =========================================================
     3. NAVBAR: sombra al hacer scroll + barra de progreso
     ========================================================= */
  const nav = document.getElementById('mainNav');
  const navProgress = document.getElementById('navProgress');

  function onScroll(){
    nav.classList.toggle('scrolled', window.scrollY > 30);

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    navProgress.style.width = progress + '%';

    toggleBackToTop();
    revealOnScroll();
    animateSkillBars();
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* =========================================================
     4. MENÚ MÓVIL: cerrar al elegir una opción
     ========================================================= */
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('#navList .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('show')){
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  /* =========================================================
     5. SCROLLSPY: resaltar el enlace activo según la sección visible
     ========================================================= */
  const sections = document.querySelectorAll('main section, header.hero');
  const sectionMap = new Map();
  sections.forEach(sec => sectionMap.set(sec.id, document.querySelector(`.nav-link[data-section="${sec.id}"]`)));

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = sectionMap.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });

  sections.forEach(sec => spyObserver.observe(sec));

  /* =========================================================
     6. REVEAL ON SCROLL (Intersection Observer)
     ========================================================= */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const delay = entry.target.getAttribute('data-reveal-delay') || 0;
        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  function revealOnScroll(){ /* manejado por IntersectionObserver, función reservada */ }

  /* =========================================================
     7. TERMINAL: animación de escritura en el hero
     ========================================================= */
  const typedLine = document.getElementById('typedLine');
  const terminalOutput = document.getElementById('terminalOutput');

  const commands = [
    {
      text: 'whoami',
      output: [
        { k: 'nombre', v: 'Alex Rivera' },
        { k: 'rol', v: 'Full Stack Developer' },
        { k: 'stack', v: 'JS · React · Node · SQL' }
      ]
    },
    {
      text: 'status --disponibilidad',
      output: [
        { k: 'estado', v: 'disponible' },
        { k: 'inicio', v: 'inmediato' }
      ]
    }
  ];

  let cmdIndex = 0;

  function typeCommand(){
    const cmd = commands[cmdIndex % commands.length];
    let charIndex = 0;
    typedLine.textContent = '';
    terminalOutput.innerHTML = '';

    const typeInterval = setInterval(() => {
      typedLine.textContent = cmd.text.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === cmd.text.length){
        clearInterval(typeInterval);
        setTimeout(() => showOutput(cmd.output), 350);
      }
    }, 65);
  }

  function showOutput(lines){
    lines.forEach((line, i) => {
      setTimeout(() => {
        const p = document.createElement('p');
        p.className = 't-output-line';
        p.innerHTML = `<span class="k">${line.k}:</span> <span class="v">${line.v}</span>`;
        terminalOutput.appendChild(p);
      }, i * 220);
    });

    setTimeout(() => {
      cmdIndex++;
      setTimeout(typeCommand, 1800);
    }, lines.length * 220 + 1500);
  }

  typeCommand();

  /* =========================================================
     8. CONTADORES ANIMADOS (estadísticas del hero)
     ========================================================= */
  const statNums = document.querySelectorAll('.stat-num');
  let statsAnimated = false;

  function animateStats(){
    if (statsAnimated) return;
    const heroSection = document.getElementById('inicio');
    const rect = heroSection.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;

    statsAnimated = true;
    statNums.forEach(num => {
      const target = parseInt(num.getAttribute('data-count'), 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const interval = setInterval(() => {
        current += step;
        if (current >= target){
          current = target;
          clearInterval(interval);
        }
        num.textContent = current;
      }, 30);
    });
  }
  animateStats();
  window.addEventListener('scroll', animateStats);

  /* =========================================================
     9. BARRAS DE HABILIDADES: animar al entrar en pantalla
     ========================================================= */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  let barsAnimated = false;

  function animateSkillBars(){
    if (barsAnimated) return;
    const skillsSection = document.getElementById('habilidades');
    if (!skillsSection) return;
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.8 || rect.bottom < 0) return;

    barsAnimated = true;
    skillBars.forEach(bar => {
      const pct = bar.getAttribute('data-percent');
      bar.style.width = pct + '%';
    });
  }

  /* =========================================================
     10. FILTRO DE PROYECTOS
     ========================================================= */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  const noResults = document.getElementById('noResults');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;

      projectItems.forEach(item => {
        const category = item.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;

        item.classList.add('filtering');
        setTimeout(() => {
          if (matches){
            item.classList.remove('hide');
            visibleCount++;
          } else {
            item.classList.add('hide');
          }
          requestAnimationFrame(() => item.classList.remove('filtering'));
        }, 200);
      });

      setTimeout(() => {
        noResults.classList.toggle('d-none', visibleCount !== 0 || filter === 'all');
      }, 250);
    });
  });

  /* =========================================================
     11. VALIDACIÓN DE FORMULARIO DE CONTACTO
     ========================================================= */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  function validateField(field){
    const valid = field.checkValidity();
    field.classList.toggle('is-invalid', !valid);
    field.classList.toggle('is-valid', valid);
    return valid;
  }

  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll('input, textarea');
    let allValid = true;
    fields.forEach(field => { if (!validateField(field)) allValid = false; });

    if (!allValid){
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="btn-text"><i class="bi bi-arrow-repeat"></i> Enviando...</span>';

    // Simulación de envío (no hay backend conectado en esta plantilla)
    setTimeout(() => {
      form.classList.add('d-none');
      formSuccess.classList.remove('d-none');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1100);
  });

  /* =========================================================
     12. BOTÓN VOLVER ARRIBA
     ========================================================= */
  const backToTop = document.getElementById('backToTop');

  function toggleBackToTop(){
    backToTop.classList.toggle('show', window.scrollY > 500);
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =========================================================
     13. BOTÓN DE CV (placeholder informativo)
     ========================================================= */
  const cvBtn = document.getElementById('cvBtn');
  cvBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cvBtn.innerHTML = '<i class="bi bi-info-circle"></i> Agrega tu CV en /assets';
    setTimeout(() => {
      cvBtn.innerHTML = '<i class="bi bi-download"></i> Descargar CV';
    }, 2200);
  });

});
