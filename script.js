// --- Défilement fluide pour la navbar ---
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// --- Gestion des modales (projets) ---
const modals = document.querySelectorAll(".modal");
const openButtons = document.querySelectorAll(".open-modal");
const closeButtons = document.querySelectorAll(".close");

openButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    document.getElementById(target).style.display = "flex";
  });
});

closeButtons.forEach(close => {
  close.addEventListener("click", () => {
    close.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", (e) => {
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

// --- Animation des barres de compétences ---
const skillBars = document.querySelectorAll(".skill-bar span");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        const targetWidth = bar.getAttribute("style").match(/width:\s*([0-9]+%)/)[1];
        bar.style.width = targetWidth;
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });

observer.observe(document.querySelector("#skills"));
