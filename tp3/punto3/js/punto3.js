// Enlazar la hoja de estilos desde JavaScript
const hojaEstilos = document.createElement("link");
hojaEstilos.rel = "stylesheet";
hojaEstilos.href = "css/estilos.css";
document.head.appendChild(hojaEstilos);

// Enlazar la imagen principal desde JavaScript
const imagenPrincipal = document.querySelector("main section:first-child figure img");
if (imagenPrincipal) {
    imagenPrincipal.setAttribute("src", "imagenes/cinepolis.webp");
    imagenPrincipal.setAttribute("alt", "Complejo Cinépolis con sus modernas salas de cine");

    imagenPrincipal.style.transition = "transform 0.35s ease, filter 0.35s ease, box-shadow 0.35s ease";
    imagenPrincipal.addEventListener("mouseenter", () => {
        imagenPrincipal.style.transform = "scale(1.025)";
        imagenPrincipal.style.filter = "sepia(0) contrast(1.12) brightness(1.04)";
    });
    imagenPrincipal.addEventListener("mouseleave", () => {
        imagenPrincipal.style.transform = "scale(1)";
        imagenPrincipal.style.filter = "sepia(0.12) contrast(1.06)";
    });
}

// Seleccionar todas las películas de la tabla de cartelera
const peliculas = document.querySelectorAll("#cartelera tbody th[scope='row']");
console.log("Cantidad de películas encontradas:", peliculas.length);

peliculas.forEach((pelicula, indice) => {
    const tituloOriginal = pelicula.textContent.trim();

    console.log(`Película ${indice + 1}:`, tituloOriginal);

    // Clase común para todas las películas
    pelicula.classList.add("pelicula-cartelera");
    pelicula.tabIndex = 0;
    pelicula.dataset.pelicula = tituloOriginal;

    const fila = pelicula.closest("tr");
    fila?.classList.add("fila-pelicula");

    // Estados visuales interactivos
    const activarPelicula = () => {
        peliculas.forEach((item) => item.classList.remove("pelicula-activa"));
        pelicula.classList.add("pelicula-activa");
        console.log("Película activa:", pelicula.dataset.pelicula);
    };

    pelicula.addEventListener("mouseenter", activarPelicula);
    pelicula.addEventListener("click", activarPelicula);
    pelicula.addEventListener("focus", activarPelicula);
});

// Modificar una película en particular
if (peliculas[0]) {
    peliculas[0].innerHTML = "<span class='nombre-pelicula'>Avatar 2</span><small>Estreno destacado</small>";
    peliculas[0].dataset.pelicula = "Avatar 2";
}

// Reglas de estilo y animaciones agregadas desde JavaScript
const estilosAdicionales = document.createElement("style");
estilosAdicionales.textContent = `
    .pelicula-cartelera {
        position: relative;
        cursor: pointer;
        transition:
            transform 0.24s ease,
            box-shadow 0.24s ease,
            background 0.24s ease,
            color 0.24s ease;
        outline: none;
    }

    .pelicula-cartelera:hover,
    .pelicula-cartelera:focus,
    .pelicula-cartelera.pelicula-activa {
        transform: translateY(-4px) scale(1.025);
        background: linear-gradient(135deg, #781f24, #c43d35) !important;
        color: #fff8dc !important;
        box-shadow: 0 12px 24px rgba(120, 31, 36, 0.32);
        z-index: 2;
    }

    .pelicula-cartelera:focus-visible {
        outline: 4px solid #e2ad3d;
        outline-offset: 3px;
    }

    .nombre-pelicula {
        display: block;
        font-size: 1.08rem;
    }

    .pelicula-cartelera small {
        display: block;
        margin-top: 5px;
        color: #e2ad3d;
        font-family: "Courier New", monospace;
        font-size: 0.68rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    .fila-pelicula {
        transition: filter 0.25s ease, transform 0.25s ease;
    }

    .fila-pelicula:hover {
        filter: brightness(1.025);
    }

    #cartelera {
        box-shadow: 7px 7px 0 rgba(196, 61, 53, 0.18);
    }

    #cartelera table {
        animation: aparecerCartelera 0.7s ease both;
    }

    .pelicula-cartelera {
        animation: entradaPelicula 0.58s ease both;
    }

    .pelicula-cartelera:nth-of-type(2) {
        animation-delay: 0.14s;
    }

    @keyframes entradaPelicula {
        from {
            opacity: 0;
            transform: translateX(-24px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes aparecerCartelera {
        from {
            opacity: 0;
            transform: translateY(22px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .pelicula-cartelera,
        #cartelera table {
            animation: none !important;
        }
    }
`;
document.head.appendChild(estilosAdicionales);

