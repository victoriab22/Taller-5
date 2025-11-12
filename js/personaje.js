
const URL_API = "https://dragonball-api.com/api/characters";

const contenedorDetalle = document.getElementById("info-personaje");

const parametros = new URLSearchParams(window.location.search);
const idPersonaje = parametros.get("id");

function crearDetalle(personaje) {
  const seccion = document.createElement("div");

  const encabezado = document.createElement("div");
  encabezado.className = "encabezado-detalle";

  const imagen = document.createElement("img");
  imagen.src = personaje.image || "";
  imagen.alt = personaje.name || "Personaje";

  const informacion = document.createElement("div");
  informacion.className = "info-principal";
  informacion.innerHTML = `
    <h2>${personaje.name || "Desconocido"}</h2>
    <p><strong>Raza:</strong> ${personaje.race || "—"}</p>
    <p><strong>Género:</strong> ${personaje.gender || "—"}</p>
    <p><strong>Afiliación:</strong> ${personaje.affiliation || "—"}</p>
    <p><strong>Base KI:</strong> ${personaje.base_ki || "—"}</p>
    <p><strong>Total KI:</strong> ${personaje.total_ki || "—"}</p>
    <p style="margin-top:10px; color:#cfcfcf;">
      ${personaje.description || ""}
    </p>
  `;

  encabezado.appendChild(imagen);
  encabezado.appendChild(informacion);
  seccion.appendChild(encabezado);

  if (personaje.originplanet) {
    const planeta = personaje.originplanet;

    const contenedorPlaneta = document.createElement("div");
    contenedorPlaneta.innerHTML = `
      <h3 class="titulo-seccion">Planeta de origen</h3>
      <div class="contenedor-planeta">
        <img src="${planeta.image || ""}" alt="${planeta.name || "Planeta"}">
        <div>
          <h4>${planeta.name || "Desconocido"}</h4>
          <p>${planeta.isDestroyed ? "<strong>PLANETA DESTRUIDO</strong>" : ""}</p>
          <p style="color:#cfcfcf; margin-top:6px;">${planeta.description || ""}</p>
        </div>
      </div>
    `;

    seccion.appendChild(contenedorPlaneta);
  }

  if (personaje.transformations && personaje.transformations.length > 0) {
    const contenedorTransformaciones = document.createElement("div");
    contenedorTransformaciones.innerHTML = `
      <h3 class="titulo-seccion">Transformaciones de ${personaje.name}</h3>
    `;

    const listaTransformaciones = document.createElement("div");
    listaTransformaciones.className = "contenedor-transformaciones";

    personaje.transformations.forEach(transformacion => {
      const tarjetaTrans = document.createElement("div");
      tarjetaTrans.className = "tarjeta-transformacion";

      tarjetaTrans.innerHTML = `
        <img src="${transformacion.image || ""}" alt="${transformacion.name || "Transformación"}">
        <h4>${transformacion.name || "—"}</h4>
        <p>Ki: ${transformacion.ki || "—"}</p>
      `;

      listaTransformaciones.appendChild(tarjetaTrans);
    });

    contenedorTransformaciones.appendChild(listaTransformaciones);
    seccion.appendChild(contenedorTransformaciones);
  }

  return seccion;
}

async function cargarDetalle() {
  contenedorDetalle.innerHTML = "<p>Cargando información del personaje...</p>";

  if (!idPersonaje) {
    contenedorDetalle.innerHTML = "<p>No se recibió el ID del personaje.</p>";
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/${idPersonaje}`);
    if (!respuesta.ok) throw new Error("Error al obtener datos");

    const personaje = await respuesta.json();

    contenedorDetalle.innerHTML = "";
    contenedorDetalle.appendChild(crearDetalle(personaje));
  } catch (error) {
    console.error("Error al cargar el personaje:", error);
    contenedorDetalle.innerHTML = "<p>Error al cargar el personaje. Intenta nuevamente.</p>";
  }
}

document.addEventListener("DOMContentLoaded", cargarDetalle);
