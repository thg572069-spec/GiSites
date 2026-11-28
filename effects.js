
/* GISITES — SISTEMA DE ANIMAÇÕES */

const animatedElements = document.querySelectorAll(
  ".heading, .benefits article, .plan-card, .steps article, .care-grid, .faqs details, .contact-copy, .form, .manifesto-inner"
);

/* Prepara os elementos */
animatedElements.forEach((element, index) => {
  element.classList.add("reveal");

  element.style.setProperty(
    "--delay",
    `${(index % 4) * 90}ms`
  );
});

/* Anima apenas os elementos que entram na tela */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -25px 0px"
    }
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });

} else {
  animatedElements.forEach((element) => {
    element.classList.add("visible");
  });
}

/* Barra de progresso da página */

const progress = document.createElement("div");
progress.className = "scroll-progress";

document.body.appendChild(progress);

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progress.style.width = `${percentage}%`;
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

window.addEventListener("resize", updateProgress);

updateProgress();
