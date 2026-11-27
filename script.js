const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const opened = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.setAttribute("aria-label", opened ? "Fechar menu" : "Abrir menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    const field = document.querySelector("#plan");
    if (field) field.value = link.dataset.plan;
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Configure com o e-mail oficial que receberá os pedidos de orçamento.
const CONTACT_EMAIL = "";

const form = document.querySelector("#quote-form");
const feedback = document.querySelector("#form-feedback");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (!CONTACT_EMAIL) {
      feedback.textContent = "O formulário está pronto. Para receber solicitações, configure o e-mail oficial da GiSites na constante CONTACT_EMAIL deste arquivo.";
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent("Novo pedido de orçamento — GiSites");
    const body = encodeURIComponent([
      "Olá, GiSites! Gostaria de solicitar um orçamento.",
      "",
      "Nome: " + data.get("name"),
      "E-mail: " + data.get("email"),
      "Negócio: " + data.get("business"),
      "Plano: " + data.get("plan"),
      "",
      "Detalhes do projeto:",
      data.get("details") || "Não informado."
    ].join("\n"));

    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    feedback.textContent = "Abrindo seu aplicativo de e-mail com a solicitação preenchida.";
  });
}
