(function () {
  const root = document.documentElement;
  const loader = document.getElementById("loader");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle.querySelector(".theme-icon");
  const themeLabel = themeToggle.querySelector(".theme-label");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  const particles = document.getElementById("particles");
  const statusForm = document.getElementById("statusForm");
  const repairCode = document.getElementById("repairCode");
  const statusCode = document.getElementById("statusCode");
  const statusMessage = document.getElementById("statusMessage");
  const repairSteps = Array.from(document.querySelectorAll("#repairSteps li"));

  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("arrumacell-theme", theme);
    const isLight = theme === "light";
    themeIcon.textContent = isLight ? "☀️" : "🌙";
    themeLabel.textContent = isLight ? "Tema claro" : "Tema escuro";
    themeToggle.setAttribute("aria-label", isLight ? "Alternar para tema escuro" : "Alternar para tema claro");
  }

  applyTheme(root.dataset.theme || "dark");

  window.addEventListener("load", () => {
    window.setTimeout(() => loader.classList.add("is-hidden"), 420);
  });

  themeToggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  menuToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  if (particles) {
    const count = window.matchMedia("(max-width: 620px)").matches ? 24 : 48;
    for (let index = 0; index < count; index += 1) {
      const dot = document.createElement("span");
      dot.className = "particle";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty("--duration", `${7 + Math.random() * 9}s`);
      dot.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
      dot.style.animationDelay = `${Math.random() * -10}s`;
      particles.appendChild(dot);
    }
  }

  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  function revealVisibleElements() {
    revealElements.forEach((element) => {
      if (element.classList.contains("is-visible")) return;
      const box = element.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.9 && box.bottom > 0) {
        element.classList.add("is-visible");
      }
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
  window.addEventListener("scroll", revealVisibleElements, { passive: true });
  window.addEventListener("resize", revealVisibleElements);
  window.setTimeout(revealVisibleElements, 120);

  const messages = [
    "Seu aparelho entrou na triagem técnica e será analisado pela equipe.",
    "Peça selecionada. A equipe está aguardando confirmação de estoque.",
    "Reparo em andamento com testes de tela, bateria e sensores.",
    "Serviço finalizado. Aparelho pronto para retirada na ArrumaCell.",
  ];

  function updateRepairStatus(code) {
    const normalized = code.trim().toUpperCase() || "AC-1297";
    const numeric = normalized.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
    const activeIndex = numeric % repairSteps.length;

    statusCode.textContent = normalized;
    statusMessage.textContent = messages[activeIndex];

    repairSteps.forEach((step, index) => {
      step.classList.toggle("is-done", index < activeIndex);
      step.classList.toggle("is-active", index === activeIndex);
    });
  }

  statusForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateRepairStatus(repairCode.value);
  });
})();
