document.addEventListener('DOMContentLoaded', () => {
  // ================== CARRUSEL ==================
  const contenedor = document.querySelector(".imagenes");
  let imagenes = document.querySelectorAll(".imagenes img");
  let index = 1;
  let animando = false;

  const primera = imagenes[0].cloneNode(true);
  const ultima = imagenes[imagenes.length - 1].cloneNode(true);

  contenedor.appendChild(primera);
  contenedor.insertBefore(ultima, imagenes[0]);

  imagenes = document.querySelectorAll(".imagenes img");
  contenedor.style.transform = `translateX(-${index * 100}%)`;

  function cambiarImagen(direccion) {
    if (animando) return;
    animando = true;
    index += direccion;
    contenedor.style.transition = "transform 0.5s ease-in-out";
    contenedor.style.transform = `translateX(-${index * 100}%)`;
  }
  contenedor.addEventListener("transitionend", () => {
    if (index === 0) {
      contenedor.style.transition = "none";
      index = imagenes.length - 2;
      contenedor.style.transform = `translateX(-${index * 100}%)`;
    }
    if (index === imagenes.length - 1) {
      contenedor.style.transition = "none";
      index = 1;
      contenedor.style.transform = `translateX(-${index * 100}%)`;
    }
    animando = false;
  });
  setInterval(() => cambiarImagen(1), 4000);
  window.cambiarImagen = cambiarImagen;

  // ================== SECCIONES ==================
  const secciones = document.querySelectorAll(".seccion-ocultable");

  function mostrarSeccion(id) {
    secciones.forEach(sec => {
      if (sec.id === id) {
        sec.style.display = "block";
        sec.classList.add('animate__animated', 'animate__fadeIn');
      } else {
        sec.style.display = "none";
      }
    });
  }
  // Mostrar sección inicial
  window.addEventListener('load', () => {
    const hash = location.hash.substring(1) || 'inf-inicio';
    mostrarSeccion(hash);
  });
  // Cambios en hash
  window.addEventListener('hashchange', () => {
    mostrarSeccion(location.hash.substring(1));
  });
  // Links del menú
  const links = document.querySelectorAll(".menu-items a");
  const toggle = document.getElementById("menu-toggle");

  links.forEach(link => {
    link.addEventListener("click", () => {
      toggle.checked = false;
      const hash = link.getAttribute('href').substring(1);
      location.hash = hash;
    });
  });
  // Botón contacto
  const btnContacto = document.getElementById('btn-contacto');
  if (btnContacto) {
    btnContacto.addEventListener('click', () => {
      location.hash = 'inf-contacto';
    });
  }
  // Función para mostrar la sección correspondiente
  function mostrarSeccion(hash) {
    const secciones = document.querySelectorAll('.seccion-ocultable');
    secciones.forEach(seccion => {
      if (seccion.id === hash) {
        seccion.style.display = 'block'; // Muestra la sección
      } else {
        seccion.style.display = 'none';  // Oculta otras secciones
      }
    });
  }
  // Inicializa mostrando la sección correcta al cargar
  window.addEventListener('load', () => {
    const hash = location.hash.substring(1) || 'inf-inicio'; // Muestra contacto por defecto
    mostrarSeccion(hash);
  });
  // ================== FILTROS DE PRODUCTOS ==================
  const botones = document.querySelectorAll('.filtros button');
  const productos = document.querySelectorAll('.producto');

  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      botones.forEach(b => b.classList.remove('activo'));
      btn.classList.add('activo');

      const categoria = btn.getAttribute('data-categoria');

      productos.forEach(p => {
        p.style.display = (categoria === 'todos' || p.dataset.categoria === categoria) ? 'block' : 'none';
      });
    });
  });
  btnContacto.addEventListener('click', () => {
    location.hash = 'inf-contacto';
    mostrarSeccion('inf-contacto'); // evita retrasos o fallos
  });

  document.querySelectorAll(".convocatoria button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Aquí puedes mostrar más información 😉");
    });
  });

});