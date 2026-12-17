// Menu principal: el boton abre y cierra la lista de enlaces
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav-container");
  const boton = document.querySelector(".nav-menu-toggle");
  const menu = document.getElementById("menu-principal");
  if (!nav || !boton || !menu) return;

  // Solo se oculta el menu cuando este script esta activo
  nav.classList.add("menu-js");

  const fijarEstado = (abierto) => {
    nav.classList.toggle("menu-abierto", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  };

  boton.addEventListener("click", () => {
    fijarEstado(!nav.classList.contains("menu-abierto"));
  });

  // Se cierra al elegir un enlace o al presionar Escape
  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) fijarEstado(false);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && nav.classList.contains("menu-abierto")) {
      fijarEstado(false);
      boton.focus();
    }
  });
});
