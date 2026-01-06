// ✅ Animación en cascada para textos (incluye listas y títulos)
document.addEventListener("DOMContentLoaded", () => {
  const texts = document.querySelectorAll(
    ".welcome-text, .content-block p, .content-block h2, .services-list p, .services-list li"
  );

  texts.forEach((p, tIndex) => {
    const words = p.innerText.trim().split(/\s+/);
    p.innerHTML = "";

    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "cascade-word";
      span.textContent = word;

      // 🔹 retraso inicial reducido para que la primera palabra no tarde tanto
      const baseDelay = 0.3 + 0.2 * tIndex;
      span.style.animationDelay = `${baseDelay + 0.1 * index}s`;

      p.appendChild(span);
      p.appendChild(document.createTextNode(" "));
    });

    // 🔹 sincronizar marcador si es <li>
    if (p.tagName === "LI") {
      const baseDelay = 0.3 + 0.2 * tIndex;
      p.style.setProperty("--marker-delay", `${baseDelay}s`);
    }
  });

  // Foto portada de la primera sección: entra más rápido después del texto inicial
  const firstText = texts[0];
  if (firstText) {
    const wordsCount = firstText.innerText.trim().split(/\s+/).length;
    const totalDelay = 0.5 + 0.1 * wordsCount;
    const photo = document.querySelector(".left-in");
    if (photo) {
      photo.style.setProperty("--photo-delay", `${totalDelay}s`);
    }
  }
});

// ✅ Control de secciones
function showSection(sectionId) {
  // Ocultar todas las secciones
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });

  // Mostrar solo la sección seleccionada
  const selected = document.getElementById(sectionId);
  if (selected) {
    selected.classList.add('active');
  }

  // 🔹 Caso especial: volver a la sección 2
  if (sectionId === 'section2') {
    // Ocultar todos los bloques de contenido
    document.querySelectorAll('.content-block').forEach(block => {
      block.classList.remove('active');
    });

    // Mostrar la foto portada y los botones
    const photoRight = document.querySelector('.photo-right');
    if (photoRight) {
      photoRight.style.display = 'inline-block';

      const img = photoRight.querySelector("img");
      if (img && !img.classList.contains("already-shown")) {
        img.classList.add("animate-once");

        // 🔹 Cuando termine la animación, marcamos que ya se mostró
        img.addEventListener("animationend", () => {
          img.classList.remove("animate-once");
          img.classList.add("already-shown");
        }, { once: true });
      }
    }

    const sideNav = document.querySelector('.side-nav');
    if (sideNav) {
      sideNav.style.display = 'flex';
    }
  }
}

// ✅ Control de contenidos dentro de la segunda sección
function showContent(id) {
  // Ocultar todos los bloques
  document.querySelectorAll('.content-block').forEach(block => {
    block.classList.remove('active');
  });

  // Mostrar solo el bloque seleccionado
  const selected = document.getElementById(id);
  if (selected) {
    selected.classList.add('active');
  }

  // Ocultar la foto portada cuando se muestra un bloque
  const photoRight = document.querySelector('.photo-right');
  if (photoRight) {
    photoRight.style.display = 'none';
  }

  // Ocultar la barra lateral de botones cuando se muestra un bloque
  const sideNav = document.querySelector('.side-nav');
  if (sideNav) {
    sideNav.style.display = 'none';
  }
}

// ✅ Control de contenidos en la tercera sección (Fotos/Videos)
const photos = [
  "Imágenes/01.jpg",
  "Imágenes/02.jpg",
  "Imágenes/03.jpg",
  "Imágenes/04.jpg",
  "Imágenes/05.jpg",
  "Imágenes/06.jpg",
  "Imágenes/07.jpg",
  "Imágenes/08.jpg",
  "Imágenes/09.jpg",
  "Imágenes/10.jpg",
  "Imágenes/11.jpg",
  "Imágenes/12.jpg",
  "Imágenes/13.jpg",
  "Imágenes/14.jpg",
  "Imágenes/15.jpg",
  "Imágenes/16.jpg",
  "Imágenes/17.jpg",
  "Imágenes/18.jpg",
  "Imágenes/19.jpg",
  "Imágenes/20.jpg",
  "Imágenes/21.jpg",
  "Imágenes/22.jpg",
  "Imágenes/23.jpg",
  "Imágenes/24.jpg",
  "Imágenes/25.jpg",
  "Imágenes/26.jpg",
  "Imágenes/27.jpg",
  "Imágenes/28.jpg",
  "Imágenes/29.jpg",
  "Imágenes/30.jpg",
  "Imágenes/31.jpg",
  "Imágenes/32.jpg",
  "Imágenes/33.jpg",
  "Imágenes/34.jpg",
  "Imágenes/35.jpg",
  "Imágenes/36.jpg",
  "Imágenes/37.jpg",
];
let currentIndex = 0;
let slideshowInterval;
let isPaused = false;

function startSlideshow() {
  const img = document.getElementById("slideshowImage");
  img.src = photos[currentIndex]; // CORREGIDO

  slideshowInterval = setInterval(() => {
    if (!isPaused) {
      currentIndex = (currentIndex + 1) % photos.length; // CORREGIDO
      img.src = photos[currentIndex];
    }
  }, 2000);

  // Un clic → pausa/continúa
  img.onclick = () => {
    isPaused = !isPaused;
  };

  // Doble clic → salir
  img.ondblclick = () => {
    clearInterval(slideshowInterval);
    document.getElementById("photos-content").classList.remove("active");
    document.getElementById("section3").scrollIntoView();
    currentIndex = 0;
    isPaused = false;
  };
}

function showMedia(type) {
  document.getElementById("photos-content").classList.remove("active");
  document.getElementById("videos-content").classList.remove("active");

  if (type === "photos") {
    document.getElementById("photos-content").classList.add("active");
    startSlideshow();
  } else if (type === "videos") {
    document.getElementById("videos-content").classList.add("active");
    clearInterval(slideshowInterval);

    const video = document.getElementById("videoPlayer");
    video.play();

    // Un clic → pausa/continúa
    video.onclick = () => {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    };

    // Doble clic → salir
    video.ondblclick = () => {
      video.pause();
      video.currentTime = 0;
      document.getElementById("videos-content").classList.remove("active");
      document.getElementById("section3").scrollIntoView();
    };

    // Al terminar → volver a sección 3
    video.onended = () => {
      document.getElementById("videos-content").classList.remove("active");
      document.getElementById("section3").scrollIntoView();
    };
  }
}                                 