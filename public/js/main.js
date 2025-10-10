// public/js/main.js

/* ================================================= */
/* CONFIGURACIÓN BASE                                */
/* ================================================= */

// La URL base de la API
const API_BASE_URL = "http://localhost:5000/api/productos"; 
let productosContenedor; 

// Obtener el contenedor cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    productosContenedor = document.getElementById('productos-contenedor');
    // Iniciar la carga de productos sin filtro al inicio
    cargarProductos();
});


/* ================================================= */
/* 1. FUNCIONALIDAD DE FILTRADO POR MARCA            */
/* ================================================= */

/**
 * Maneja el clic en un enlace de marca y recarga los productos.
 * @param {string} marca - El nombre de la marca a filtrar.
 * @param {Event} event - El objeto de evento del clic.
 */
function filtrarPorMarca(marca, event) {
    // Evita que el navegador navegue a '#'
    event.preventDefault(); 
    
    // Remueve la clase 'active-filter' de todos los enlaces y la agrega al actual
    document.querySelectorAll('.lista-marcas a').forEach(a => a.classList.remove('active-filter'));
    event.target.classList.add('active-filter');
    
    // Carga los productos con el filtro
    cargarProductos(marca);
}
// Hacemos que esta función sea global (importante para que el onclick del HTML la encuentre)
window.filtrarPorMarca = filtrarPorMarca; 


/* ================================================= */
/* 2. LÓGICA DE CARGA DE PRODUCTOS                   */
/* ================================================= */

/**
 * Función principal para obtener y renderizar los productos.
 * @param {string | null} marca - Marca opcional para filtrar.
 */
async function cargarProductos(marca = null) {
    if (!productosContenedor) return; // Salir si el contenedor no está listo

    productosContenedor.innerHTML = ''; // Limpiar productos anteriores
    
    // 1. CONSTRUIR LA URL DE LA API
    let fetchURL = API_BASE_URL;
    if (marca) {
        // Si hay una marca, añade el parámetro de consulta.
        fetchURL = `${API_BASE_URL}?marca=${encodeURIComponent(marca)}`;
    }
    
    try {
        const response = await fetch(fetchURL); // 💡 Usa la URL construida
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const productos = await response.json();
        
        if (productos.length === 0) {
             productosContenedor.innerHTML = '<p style="color: #e0e0e0; text-align:center; grid-column: 1 / -1;">No se encontraron productos para esta marca.</p>';
             return;
        }

        // 2. Renderizar cada producto
        productos.forEach(producto => {
            const tarjeta = crearTarjetaProducto(producto);
            productosContenedor.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error al cargar productos:", error);
        productosContenedor.innerHTML = '<p style="color: #ff5555; text-align:center; grid-column: 1 / -1;">Error al cargar productos. Asegúrate que el servidor esté corriendo.</p>';
    }
}


/* ================================================= */
/* 3. GENERADOR DE HTML DE LA TARJETA (crearTarjetaProducto) */
/* ================================================= */

/**
 * Función que crea el elemento HTML de la tarjeta de producto.
 * (Mantenemos esta función separada para la limpieza del código)
 */
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.classList.add('producto-card');

    const precioFormateado = producto.precio.toLocaleString('es-CL', {
        style: 'currency',
        currency: 'CLP', 
        minimumFractionDigits: 0
    });
    
    // Plantilla HTML de la tarjeta
    card.innerHTML = `
        <div class="producto-imagen-recuadro">
            <img src="${producto.imagenURL}" alt="${producto.nombre}">
        </div>
        <div class="producto-detalles">
            <h3>${producto.nombre}</h3>
            <p class="producto-precio">${precioFormateado}</p>
        </div>
        <button class="btn-agregar-carrito">Agregar al carrito</button>
    `;
    return card;
}


/* ================================================= */
/* 4. FUNCIONALIDAD DEL MENÚ DESPLEGABLE             */
/* ================================================= */

// Función para alternar la visibilidad del menú
function toggleDropdown(event) {
    event.preventDefault();
    const dropdownContent = document.querySelector('.dropdown-content');
    dropdownContent.classList.toggle('show');
}
window.toggleDropdown = toggleDropdown; // Hacemos la función global

// Cierra el menú si el usuario hace clic en cualquier otro lugar de la página
window.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.dropdown');
    // Aseguramos que el evento existe y que el clic no fue dentro del dropdown
    if (dropdown && !dropdown.contains(event.target)) { 
        const openDropdown = document.querySelector('.show');
        if (openDropdown) {
            openDropdown.classList.remove('show');
        }
    }
});