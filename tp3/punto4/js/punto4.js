document.addEventListener("DOMContentLoaded", () => {
	const contenedorPrincipal = document.querySelector("main");

	if (!contenedorPrincipal) {
		return;
	}

	const mensajeServicio = document.createElement("p");
	mensajeServicio.textContent =
		"Servicio de corte de césped y desmalezado en El Carril y localidades cercanas. Consultas por teléfono o WhatsApp: +54 9 3872 13-6055.";
	mensajeServicio.classList.add("mensaje-servicio");

	const estilosMensaje = document.createElement("style");
	estilosMensaje.textContent = `
		.mensaje-servicio {
			grid-column: 1 / -1;
			margin: 0;
			padding: 16px 20px;
			border: 1px solid #dce8d9;
			border-radius: 16px;
			background: linear-gradient(90deg, rgba(204, 230, 160, 0.28), rgba(119, 170, 112, 0.12));
			color: #183a2c;
			font-weight: 700;
			text-align: center;
		}
	`;
	document.head.appendChild(estilosMensaje);

	contenedorPrincipal.appendChild(mensajeServicio);

	const seccionComplementaria = Array.from(
		contenedorPrincipal.querySelectorAll(":scope > section")
	).find((seccion) => seccion.querySelector("h2")?.textContent.trim() === "Información Complementaria");

	if (seccionComplementaria) {
		seccionComplementaria.remove();
	}
});

