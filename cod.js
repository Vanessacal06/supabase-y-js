const supabaseUrl = "https://hyarhtmrfqisogzeolkt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5YXJodG1yZnFpc29nemVvbGt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxMTE1NDEsImV4cCI6MjA5MzY4NzU0MX0.bPb_4NxEueMR5rENFy7bLxApjq0pKZncFhF4nKRW0Fw";

const cliente = supabase.createClient(supabaseUrl, supabaseKey);
let limite = 4;
let categoriaActual = "Todos";

async function cargarProductos() {
    let consulta = cliente
        .from("productos")
        .select(`
            *,
            categorias(nombre)
        `)
        .limit(limite);
    if (categoriaActual !== "Todos") {
        consulta = consulta.eq(
            "categorias.nombre",
            categoriaActual
        );
    }
    const { data, error } = await consulta;
    console.log(data);
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";
    data.forEach(producto => {
        contenedor.innerHTML += `
        <div class="producto">
            <img src="${producto.imagen}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <div class="categoria">
                ${producto.categorias.nombre}
            </div>
        </div>
        `;
    });
}

function filtrarProductos(categoria) {
    categoriaActual = categoria;
    limite = 4;
    cargarProductos();
}

document
    .getElementById("btnMas")
    .addEventListener("click", () => {
        limite += 4;
        cargarProductos();
    });
cargarProductos();