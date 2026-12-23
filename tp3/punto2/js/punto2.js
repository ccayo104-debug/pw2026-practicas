// Enlazar la hoja de estilos CSS desde JavaScript
const hojaEstilos = document.createElement("link");
hojaEstilos.rel = "stylesheet";
hojaEstilos.href = "css/estilos.css";
document.head.appendChild(hojaEstilos);

// 1. Seleccionar la imagen principal de la receta
const imagenPrincipal = document.querySelector("#info figure img");

if (imagenPrincipal) {
    // 2. Consultar y mostrar los atributos src y alt originales
    console.log("src original:", imagenPrincipal.getAttribute("src"));
    console.log("alt original:", imagenPrincipal.getAttribute("alt"));

    // 3. Modificar la imagen con setAttribute
    imagenPrincipal.setAttribute("src", "imagenes/empanadas.webp");
    imagenPrincipal.setAttribute("alt", "Empanadas salteñas caseras doradas y listas para servir");

    // Estilos directos sobre la imagen
    imagenPrincipal.style.width = "100%";
    imagenPrincipal.style.height = "auto";
    imagenPrincipal.style.borderRadius = "20px";
    imagenPrincipal.style.boxShadow = "0 18px 38px rgba(90, 60, 120, 0.28)";
    imagenPrincipal.style.transition = "transform 0.28s ease, box-shadow 0.28s ease";

    imagenPrincipal.addEventListener("mouseenter", () => {
        imagenPrincipal.style.transform = "scale(1.025) rotate(-1deg)";
        imagenPrincipal.style.boxShadow = "0 24px 48px rgba(255, 114, 189, 0.32)";
    });

    imagenPrincipal.addEventListener("mouseleave", () => {
        imagenPrincipal.style.transform = "scale(1) rotate(0deg)";
        imagenPrincipal.style.boxShadow = "0 18px 38px rgba(90, 60, 120, 0.28)";
    });
}

// 4. Modificar el apartado de recomendaciones
const tituloConsejos = [...document.querySelectorAll("main section h2")]
    .find((titulo) => titulo.textContent.trim() === "Consejos");

if (tituloConsejos) {
    const parrafoConsejos = tituloConsejos.nextElementSibling;

    if (parrafoConsejos) {
        parrafoConsejos.innerHTML = "<strong>Consejo de cocción:</strong> Dejá enfriar completamente el relleno antes de armar las empanadas. Esto ayuda a conservar el jugo dentro de la masa y evita que se abran durante el horneado.";
    }
}

// 5. Agregar una clase CSS a la lista de ingredientes
const listaIngredientes = document.querySelector("#ingredientes ul");
if (listaIngredientes) {
    listaIngredientes.classList.add("lista-ingredientes-dinamica");
}

// 6. Reglas de estilo adicionales agregadas desde JavaScript
const estilosAdicionales = document.createElement("style");
estilosAdicionales.textContent = `
    .lista-ingredientes-dinamica li {
        transition: transform 0.2s ease, background 0.2s ease, padding-left 0.2s ease;
    }

    .lista-ingredientes-dinamica li:hover {
        transform: translateX(7px);
        background: rgba(255, 114, 189, 0.09);
        border-radius: 10px;
        padding-left: 50px;
    }

    #preparacion li {
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    #preparacion li:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 22px rgba(104, 183, 255, 0.18);
    }

    main section {
        animation: entradaReceta 0.55s ease both;
    }

    main section:nth-of-type(2) { animation-delay: 0.08s; }
    main section:nth-of-type(3) { animation-delay: 0.16s; }

    @keyframes entradaReceta {
        from {
            opacity: 0;
            transform: translateY(18px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(estilosAdicionales);
