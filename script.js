document.addEventListener('DOMContentLoaded', () => {
  const NUXWEB_WHATSAPP = '5571920038893';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. BARRA DE PROGRESSO CINEMATOGRÁFICA NO TOPO */
  const progressBar = document.getElementById('cinemaProgress');
  const updateScrollProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* 2. EFEITO SLOT (ODÔMETRO / ROLAGEM) EM PREÇOS E MÉTRICAS */
  const runSlotEffect = (el) => {
    if (!el || el.dataset.slotDone === 'true') return;
    el.dataset.slotDone = 'true';

    const targetText = (el.dataset.slot || el.textContent || '').trim();
    if (!targetText || prefersReducedMotion) {
      el.textContent = targetText;
      return;
    }

    const slotChars = '0123456789R$%,.+<ºh/s ';
    const duration = 950;
    const intervalMs = 45;
    const startTime = performance.now();

    el.classList.add('is-rolling');

    const timer = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      let output = '';
      for (let i = 0; i < targetText.length; i += 1) {
        const ch = targetText[i];
        if (ch === ' ') {
          output += ' ';
          continue;
        }
        const revealAt = (i / Math.max(targetText.length, 1)) * 0.72 + 0.18;
        if (progress >= revealAt) {
          output += ch;
        } else {
          output += slotChars[Math.floor(Math.random() * slotChars.length)];
        }
      }

      el.textContent = output;

      if (progress >= 1) {
        clearInterval(timer);
        el.textContent = targetText;
        el.classList.remove('is-rolling');
        el.classList.add('is-landed');
      }
    }, intervalMs);
  };

  /* 3. ANIMAÇÃO CINEMATOGRÁFICA DE REVELAÇÃO + GRÁFICOS DE SLOT */
  const revealElements = document.querySelectorAll('.cinema-reveal');
  const barGraphs = document.querySelectorAll('.slot-graph');

  const activateElement = (el) => {
    const delay = Number(el.dataset.delay || 0);
    setTimeout(() => {
      el.classList.add('is-visible');
      el.querySelectorAll('.slot-inline').forEach(runSlotEffect);
    }, prefersReducedMotion ? 0 : delay);
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => {
      el.classList.add('is-visible');
      el.querySelectorAll('.slot-inline').forEach(runSlotEffect);
    });
    barGraphs.forEach((g) => g.classList.add('is-animated'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          activateElement(entry.target);
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const graphObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-animated');
          entry.target
            .closest('.site-type-card')
            ?.querySelectorAll('.slot-inline')
            .forEach(runSlotEffect);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    barGraphs.forEach((g) => graphObserver.observe(g));

    // Garante que elementos já visíveis no topo carreguem logo com efeito slot
    setTimeout(() => {
      document.querySelectorAll('.hero .slot-inline, .promo-bar .slot-inline').forEach(runSlotEffect);
    }, 180);
  }

  /* 4. FAQ ACCORDION */
  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));

      if (!isOpen) {
        item.querySelectorAll('.slot-inline').forEach((slotEl) => {
          slotEl.dataset.slotDone = 'false';
          runSlotEffect(slotEl);
        });
      }
    });
  });

  /* 5. MÁSCARA E ENVIO DO FORMULÁRIO DE ORÇAMENTO PARA O WHATSAPP */
  const quoteForm = document.getElementById('quoteForm');
  const nomeInput = document.getElementById('nomeEmpresa');
  const whatsInput = document.getElementById('whatsappCliente');
  const nomeError = document.getElementById('nomeError');
  const whatsError = document.getElementById('whatsappError');

  if (whatsInput) {
    whatsInput.addEventListener('input', () => {
      const digits = whatsInput.value.replace(/\D/g, '').slice(0, 11);

      if (digits.length <= 2) {
        whatsInput.value = digits.length ? `(${digits}` : '';
      } else if (digits.length <= 6) {
        whatsInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length <= 10) {
        whatsInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
      } else {
        whatsInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
      }

      whatsInput.classList.remove('is-invalid');
      if (whatsError) whatsError.textContent = '';
    });
  }

  if (nomeInput) {
    nomeInput.addEventListener('input', () => {
      nomeInput.classList.remove('is-invalid');
      if (nomeError) nomeError.textContent = '';
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nomeValor = nomeInput ? nomeInput.value.trim() : '';
      const whatsDigitos = whatsInput ? whatsInput.value.replace(/\D/g, '') : '';
      let valid = true;

      if (nomeValor.length < 2) {
        if (nomeInput) nomeInput.classList.add('is-invalid');
        if (nomeError) nomeError.textContent = 'Informe seu nome ou o nome da empresa.';
        valid = false;
      }

      if (whatsDigitos.length < 10 || whatsDigitos.length > 11) {
        if (whatsInput) whatsInput.classList.add('is-invalid');
        if (whatsError) whatsError.textContent = 'Faltou o DDD ou um número válido.';
        valid = false;
      }

      if (!valid) return;

      const mensagem = `Olá! Vim pela NuxWeb e quero receber meu orçamento hoje.\nNome/Empresa: ${nomeValor}\nWhatsApp: ${whatsInput.value.trim()}`;
      const url = `https://wa.me/${NUXWEB_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
});
