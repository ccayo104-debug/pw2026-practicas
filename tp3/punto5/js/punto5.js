document.addEventListener("DOMContentLoaded", () => {
    const hojaEstilos = document.querySelector("#hoja-estilos");
    if (hojaEstilos) {
        hojaEstilos.setAttribute("href", "css/estilos.css");
    }

    const imagenCurso = document.querySelector("header img");
    if (imagenCurso) {
        imagenCurso.setAttribute("src", "imagenes/curso.jpg");
    }

    const tituloPrincipal = document.querySelector("header h1");
    if (tituloPrincipal) {
        tituloPrincipal.textContent = "Inscribite a tu próximo curso";
        tituloPrincipal.classList.add("titulo-destacado");
    }

    const formulario = document.querySelector("main form");
    if (!formulario) {
        return;
    }

    const campos = formulario.querySelectorAll("input, select, textarea");
    console.log("Cantidad de campos del formulario encontrados:", campos.length);
    campos.forEach((campo) => campo.classList.add("campo-formulario"));

    const campoNombre = formulario.querySelector("#nombre");
    if (campoNombre) {
        campoNombre.setAttribute("placeholder", "Ingresá tu nombre");
    }

    const condiciones = formulario.querySelector("#aceptar_condiciones")?.closest("p");
    if (condiciones) {
        condiciones.classList.add("condiciones-destacadas");
    }

    const seccionInformativa = document.createElement("section");
    seccionInformativa.textContent =
        "Antes de enviar la inscripción, revisá tus datos y seleccioná el curso y la modalidad que prefieras.";
    seccionInformativa.classList.add("informacion-inscripcion");
    seccionInformativa.setAttribute("aria-label", "Información para completar la inscripción");
    document.querySelector("main").appendChild(seccionInformativa);

    const estilosDinamicos = document.createElement("style");
    estilosDinamicos.textContent = `
        .titulo-destacado {
            text-wrap: balance;
            text-shadow: 0 5px 25px rgba(25, 4, 42, 0.48);
        }

        .campo-formulario {
            transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
        }

        .campo-formulario:focus {
            border-color: #fb4f9b;
            box-shadow: 0 0 0 4px rgba(251, 79, 155, 0.2), 0 0 18px rgba(168, 85, 247, 0.24);
            transform: translateY(-2px);
        }

        .condiciones-destacadas {
            padding: 16px;
            border: 1px solid rgba(217, 255, 112, 0.42);
            border-radius: 14px 14px 24px 14px;
            background: linear-gradient(120deg, rgba(168, 85, 247, 0.17), rgba(251, 79, 155, 0.11));
            box-shadow: 0 10px 28px rgba(168, 85, 247, 0.12), inset 0 0 22px rgba(217, 255, 112, 0.035);
        }

        .informacion-inscripcion {
            margin-top: 24px;
            padding: 18px 22px;
            border: 1px solid rgba(195, 153, 255, 0.24);
            border-left: 5px solid #fb4f9b;
            border-radius: 12px 12px 24px 12px;
            background: linear-gradient(110deg, rgba(109, 40, 217, 0.2), rgba(251, 79, 155, 0.09));
            box-shadow: 0 12px 30px rgba(5, 3, 16, 0.3), 0 0 24px rgba(168, 85, 247, 0.1);
            color: #f7efff;
            transition: transform 220ms ease, box-shadow 220ms ease;
        }

        .informacion-inscripcion:hover {
            transform: translateY(-4px) scale(1.008);
            box-shadow: 0 18px 38px rgba(5, 3, 16, 0.38), 0 0 28px rgba(251, 79, 155, 0.18);
        }
    `;
    document.head.appendChild(estilosDinamicos);
});

