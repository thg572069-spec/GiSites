
const toast = document.querySelector("#toast");

let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// Botão da promoção
document.querySelectorAll("[data-message]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.dataset.message);
  });
});

// Botões principais
document.querySelectorAll('a[href="#planos"], a[href="#contato"]').forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    showToast(
      "Estamos preparando essa etapa. Em breve você poderá continuar por aqui!"
    );
  });
});
