document.documentElement.classList.add("js-motion");

const animatedElements = document.querySelectorAll(
  ".heading, .benefits article, .plan-card, .steps article, .care-grid, .faqs details, .contact-copy, .form, .manifesto-inner"
);

animatedElements.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--delay", `${(index % 4) * 100}ms`);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -35px 0px"
});

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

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

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
