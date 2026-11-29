document.addEventListener('DOMContentLoaded', () => {
  const NUXWEB_WHATSAPP = '5571999999999';

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  const quoteForm = document.getElementById('quoteForm');
  const nomeInput = document.getElementById('nomeEmpresa');
  const whatsInput = document.getElementById('whatsappCliente');
  const nomeError = document.getElementById('nomeError');
  const whatsError = document.getElementById('whatsappError');

  if (whatsInput) {
    whatsInput.addEventListener('input', () => {
      let digits = whatsInput.value.replace(/\D/g, '').slice(0, 11);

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
