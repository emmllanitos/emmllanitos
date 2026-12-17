// Portafolio de Edwar Mayorga
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const boton = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-principal");
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Menu en celular ----------
  if (header && boton && menu) {
    // Solo se oculta el menu cuando este script esta activo
    header.classList.add("menu-js");

    const fijarMenu = (abierto) => {
      header.classList.toggle("menu-abierto", abierto);
      boton.setAttribute("aria-expanded", String(abierto));
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    };

    boton.addEventListener("click", () => fijarMenu(!header.classList.contains("menu-abierto")));

    // Se cierra al elegir un enlace o al presionar Escape
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) fijarMenu(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("menu-abierto")) {
        fijarMenu(false);
        boton.focus();
      }
    });
  }

  // ---------- Tema claro / oscuro ----------
  const raiz = document.documentElement;
  const botonTema = document.querySelector(".theme-toggle");
  const metaColor = document.querySelector('meta[name="theme-color"]');
  const temaSistema = window.matchMedia("(prefers-color-scheme: dark)");

  const aplicarTema = (tema) => {
    raiz.dataset.theme = tema;
    botonTema?.setAttribute("aria-label", tema === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    metaColor?.setAttribute("content", tema === "dark" ? "#0b1020" : "#f7f8fc");
  };

  const temaGuardado = () => {
    try {
      return localStorage.getItem("tema");
    } catch {
      return null;
    }
  };

  aplicarTema(raiz.dataset.theme === "dark" ? "dark" : "light");

  botonTema?.addEventListener("click", () => {
    const nuevo = raiz.dataset.theme === "dark" ? "light" : "dark";
    aplicarTema(nuevo);
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      // Sin almacenamiento (modo privado): el tema dura solo esta visita
    }
  });

  // Si el visitante nunca eligio un tema, sigue los cambios del sistema
  temaSistema.addEventListener("change", (e) => {
    if (!temaGuardado()) aplicarTema(e.matches ? "dark" : "light");
  });

  // ---------- Encabezado con fondo al hacer scroll ----------
  const marcarScroll = () => header?.classList.toggle("scrolled", window.scrollY > 20);
  marcarScroll();
  window.addEventListener("scroll", marcarScroll, { passive: true });

  // ---------- Enlace activo segun la seccion visible ----------
  const enlaces = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const secciones = enlaces
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && secciones.length) {
    const observadorSecciones = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          enlaces.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === `#${entrada.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secciones.forEach((s) => observadorSecciones.observe(s));
  }

  // ---------- Animacion al aparecer ----------
  const elementos = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducirMovimiento) {
    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            obs.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach((el) => observador.observe(el));
  } else {
    elementos.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Cargos que rotan en la portada ----------
  const rotador = document.querySelector(".role-rotator");
  const cargos = ["Ingeniero de Datos", "Desarrollador ETL", "Ingeniero de Software", "Líder técnico BI"];
  if (rotador && !reducirMovimiento) {
    let i = 0;
    setInterval(() => {
      rotador.classList.add("saliendo");
      setTimeout(() => {
        i = (i + 1) % cargos.length;
        rotador.textContent = cargos[i];
        rotador.classList.remove("saliendo");
      }, 350);
    }, 2800);
  }

  // ---------- Contadores de la portada ----------
  if (!reducirMovimiento) {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const meta = Number(el.dataset.count);
      const sufijo = el.dataset.suffix || "";
      const inicio = performance.now();
      const duracion = 1200;
      const paso = (ahora) => {
        const avance = Math.min((ahora - inicio) / duracion, 1);
        el.textContent = Math.round(meta * (1 - Math.pow(1 - avance, 3))) + sufijo;
        if (avance < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  // ---------- Año del pie ----------
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
});
