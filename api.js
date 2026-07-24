

const API_URL = "https://hp-api.onrender.com/api/characters";

const contenedor = document.getElementById("contenedorPersonajes");
const inputBusqueda = document.getElementById("busqueda");
const filtroCasa = document.getElementById("filtroCasa");

const mensajeCarga = document.getElementById("mensajeCarga");

let personajes = [];


const imagenDefault = "Imagenes/imagen.jpg";

// Obtener personajes
async function obtenerPersonajes() {


mensajeCarga.style.display = "block";


    try {

        const respuesta = await fetch(API_URL);

        personajes = await respuesta.json();

        console.log(personajes)
        mostrarPersonajes(personajes);
        mensajeCarga.style.display="none";

    } catch (error) {

        console.error("Error:", error);

        contenedor.innerHTML = `
            <h3 class="text-danger text-center">
                Error al cargar los personajes
            </h3>
        `;
    }
}

// Mostrar tarjetas
function mostrarPersonajes(lista) {

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = `
            <h4 class="text-center">
                No se encontraron personajes
            </h4>
        `;
        return;
    }

    lista.forEach(personaje => {

        let claseCasa = "";

        switch (personaje.house) {

            case "Gryffindor":
                claseCasa = "gryffindor";
                break;

            case "Hufflepuff":
                claseCasa = "hufflepuff";
                break;

            case "Ravenclaw":
                claseCasa = "ravenclaw";
                break;

            case "Slytherin":
                claseCasa = "slytherin";
                break;

        }

        contenedor.innerHTML += `
            <div class="col-md-4 col-lg-3">

                <div class="card shadow">

                    <img
                        src="${personaje.image || imagenDefault}"
                        class="card-img-top"
                        alt="${personaje.name}"
                    >

                    <div class="card-body">

                        <h5 class="card-title">
                            ${personaje.name}
                        </h5>

                        <p>
                            <strong>Actor:</strong>
                            ${personaje.actor || "No disponible"}
                        </p>

                        <p>
                            <strong>Especie:</strong>
                            ${personaje.species}
                        </p>

                        <p>
                            <strong>Género:</strong>
                            ${personaje.gender}
                        </p>

                        <p>
                            <strong>Patronus:</strong>
                            ${personaje.patronus || "Sin patronus"}
                        </p>

                        ${
                            personaje.house
                            ? `
                            <span class="badge house-badge ${claseCasa}">
                                ${personaje.house}
                            </span>
                            `
                            : ""
                        }

                    </div>

                </div>

            </div>
        `;
    });
}

// Filtro
function aplicarFiltros() {

    const texto = inputBusqueda.value.toLowerCase();
    const casa = filtroCasa.value;

    const resultado = personajes.filter(personaje => {

        const contenido = `
            ${personaje.name}
            ${personaje.actor}
            ${personaje.species}
            ${personaje.house}
            ${personaje.gender}
        `.toLowerCase();

        const coincideTexto = contenido.includes(texto);

        const coincideCasa =
            casa === "" || personaje.house === casa;

        return coincideTexto && coincideCasa;
    });

    mostrarPersonajes(resultado);
}

// Eventos
inputBusqueda.addEventListener("input", aplicarFiltros);

filtroCasa.addEventListener("change", aplicarFiltros);

// Inicio
obtenerPersonajes();