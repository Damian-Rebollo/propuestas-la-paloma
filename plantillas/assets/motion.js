// Movimiento compartido de las plantillas de ejemplo.
// En <head> cada página marca <html> con "anim" si el usuario no pidió reducir movimiento.
(function () {
  "use strict";

  var root = document.documentElement;
  var anim = root.classList.contains("anim");

  /* ---------- Títulos que entran palabra por palabra ---------- */
  document.querySelectorAll(".split").forEach(function (el) {
    if (!anim) return;
    var text = el.textContent.trim();
    var words = text.split(/\s+/);
    el.textContent = "";
    // Texto completo para lectores de pantalla; las palabras animadas quedan ocultas para ellos
    var sr = document.createElement("span");
    sr.className = "visually-hidden";
    sr.textContent = text;
    el.appendChild(sr);
    words.forEach(function (word, i) {
      var span = document.createElement("span");
      span.className = "w";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--i", i);
      span.textContent = word;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  });

  /* ---------- Aparecer al entrar en pantalla ---------- */
  var targets = document.querySelectorAll(".reveal, .split");
  if (anim && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Respaldo: mostrar lo que ya está en pantalla (por ejemplo al entrar con #seccion)
  function revealInView() {
    var h = window.innerHeight;
    targets.forEach(function (el) {
      if (el.classList.contains("is-visible")) return;
      var r = el.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) el.classList.add("is-visible");
    });
  }
  window.addEventListener("load", revealInView);
  window.addEventListener("hashchange", function () { setTimeout(revealInView, 60); });
  setTimeout(revealInView, 400);

  /* ---------- Header sólido al bajar + paralaje ---------- */
  var header = document.querySelector(".site-header");
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var progress = document.querySelector(".scroll-progress");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 30);

    if (anim && y < window.innerHeight * 1.5) {
      layers.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.transform = "translate3d(0," + (y * speed).toFixed(1) + "px,0)";
      });
    }

    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0).toFixed(4) + ")";
    }
    if (typeof revealInView === "function") revealInView();
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- Navegación móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principal");
  if (toggle && nav) {
    var label = toggle.querySelector(".visually-hidden");
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (header) header.classList.toggle("menu-open", open);
      if (label) label.textContent = open ? "Cerrar menú de navegación" : "Abrir menú de navegación";
    };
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

  /* ---------- Pestañas del menú (con teclado: flechas, Inicio, Fin) ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
    var list = wrap.querySelector("[role='tablist']");
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role='tab']"));
    var indicator = list.querySelector(".tab-indicator");

    function moveIndicator(tab) {
      if (!indicator || !tab) return;
      indicator.style.setProperty("--x", tab.offsetLeft + "px");
      indicator.style.setProperty("--y", tab.offsetTop + "px");
      indicator.style.setProperty("--w", tab.offsetWidth + "px");
      indicator.style.setProperty("--h", tab.offsetHeight + "px");
    }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      moveIndicator(tab);
      if (focus) {
        tab.focus();
        tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }

    function current() {
      return tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });

    // Número de orden de cada plato, para la entrada escalonada
    wrap.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.querySelectorAll(".plato").forEach(function (p, i) { p.style.setProperty("--i", i); });
    });

    select(current());
    window.addEventListener("resize", function () { moveIndicator(current()); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { moveIndicator(current()); });
    }
  });

  /* ---------- Tarjetas que se inclinan con el mouse ---------- */
  if (anim && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateY(" + (x * 8).toFixed(2) + "deg) rotateX(" + (-y * 8).toFixed(2) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- Año actual ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
