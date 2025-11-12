const listaPersonajes = document.getElementById("lista-personajes");

async function cargarPersonajes() {
  try {

    listaPersonajes.innerHTML = "<p style='color:#ccc;'>Cargando personajes...</p>";
    const respuesta = await fetch("https://dragonball-api.com/api/characters");
    const datos = await respuesta.json();

    listaPersonajes.innerHTML = "";

    if (!datos.items || datos.items.length === 0) {
      listaPersonajes.innerHTML = "<p>No se encontraron personajes en la API.</p>";
      return;
    }

    datos.items.forEach(personaje => {
      const tarjeta = document.createElement("div");
      tarjeta.classList.add("tarjeta-personaje");

      tarjeta.innerHTML = `
        <img src="${personaje.image}" alt="${personaje.name}">
        <div class="tarjeta-cuerpo">
          <h3>${personaje.name}</h3>
          <p><strong>Raza:</strong> ${personaje.race || "Desconocida"}</p>
          <p><strong>Género:</strong> ${personaje.gender || "—"}</p>
          <p><strong>Base KI:</strong> ${personaje.base_ki || "—"}</p>
          <p><strong>Total KI:</strong> ${personaje.total_ki || "—"}</p>
          <p><strong>Afiliación:</strong> ${personaje.affiliation || "—"}</p>
        </div>
      `;

      tarjeta.addEventListener("click", () => {
        window.location.href = `html/personaje.html?id=${personaje.id}`;
      });

      listaPersonajes.appendChild(tarjeta);
    });

  } catch (error) {
    console.error("Error al cargar los personajes:", error);
    listaPersonajes.innerHTML = "<p>Error al cargar los personajes. Intenta nuevamente.</p>";
  }
}

document.addEventListener("DOMContentLoaded", cargarPersonajes);
