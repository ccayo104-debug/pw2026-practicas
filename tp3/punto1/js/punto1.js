// Título principal del currículum
const tituloPrincipal = document.querySelector("header h1");

if (tituloPrincipal) {
    tituloPrincipal.textContent = "Currículum de Juan Pérez";

    // Clase agregada al elemento que contiene el nombre
    tituloPrincipal.classList.add("nombre-destacado");

    // Modificación directa de estilos del título principal
    tituloPrincipal.style.color = "#ffffff";
    tituloPrincipal.style.textAlign = "center";
    tituloPrincipal.style.letterSpacing = "0.02em";
    tituloPrincipal.style.textShadow = "0 4px 12px rgba(0, 0, 0, 0.35)";
}

// Consulta y registro del título del documento
const tituloDocumento = document.title;
console.log("Título del documento:", tituloDocumento);

// Consulta y registro de la dirección URL
const urlDocumento = document.URL;
console.log("URL del documento:", urlDocumento);

// Estilos asociados a la clase agregada mediante JavaScript
const estilosJavaScript = document.createElement("style");
estilosJavaScript.textContent = `
    .nombre-destacado {
        border-bottom: 3px solid #22c55e;
        padding-bottom: 8px;
    }
`;
document.head.appendChild(estilosJavaScript);

