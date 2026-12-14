// La Cantina Mexicana · navegación móvil, día de hoy en horarios y año del footer
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-principal");
  const label = toggle ? toggle.querySelector(".visually-hidden") : null;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    if (label) label.textContent = open ? "Cerrar menú de navegación" : "Abrir menú de navegación";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Marcar el día de hoy en la tabla de horarios
  const hoy = String(new Date().getDay()); // 0 = domingo
  document.querySelectorAll(".horarios tr[data-dias]").forEach(function (fila) {
    if (fila.dataset.dias.split(" ").indexOf(hoy) !== -1) {
      fila.classList.add("es-hoy");
      const th = fila.querySelector("th");
      const badge = document.createElement("span");
      badge.className = "badge-hoy";
      badge.textContent = "Hoy";
      th.appendChild(document.createTextNode(" "));
      th.appendChild(badge);
    }
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
