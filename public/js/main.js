
fetch("/api/productos")
    .then(res => res.json())
    .then(data => {
        const cont = document.getElementById("productos");
        cont.innerHTML = data.map(p => `
            <p>${p.nombre} - $${p.precio} - Stock: ${p.stock}</p>
        `).join("");
    })
    .catch(err => console.error(err));


// Espera a que la ventana y todos sus recursos (incluidas las imágenes) estén completamente cargados
window.addEventListener('load', () => {

    const carruselSlides = document.querySelector('.carrusel-slides');
    const slides = document.querySelectorAll('.slide');
    
    // El número total de diapositivas reales, más el clon. 
    // Ahora incluye el clon al final.
    const totalItems = slides.length; 
    
    let currentSlide = 0;

    // Función que mueve el carrusel aplicando un 'transform'
    function updateCarrusel(smoothTransition = true) {
        // Aseguramos que 'slides[0]' existe antes de usar clientWidth
        const slideWidth = slides[0] ? slides[0].clientWidth : 0; 
        const newPosition = -currentSlide * slideWidth;
        
        // Aplica o quita la transición (la clave para el salto instantáneo)
        carruselSlides.style.transition = smoothTransition ? 'transform 0.5s ease-in-out' : 'none';
        carruselSlides.style.transform = `translateX(${newPosition}px)`;
    }

    // Función para avanzar con el loop fluido
    function nextSlide() {
        // 1. Mueve el carrusel una posición hacia adelante
        currentSlide++;

        // 2. Si el carrusel llega al CLON (el último elemento, índice totalItems - 1)
        if (currentSlide === totalItems - 1) {
            
            // a. Ejecuta la transición suave hacia el clon
            updateCarrusel(true); 

            // b. Espera a que la transición termine (0.5s)
            setTimeout(() => {
                // c. Mueve instantáneamente (sin transición) al inicio real (índice 0)
                currentSlide = 0; 
                updateCarrusel(false); 
            }, 500); // 500ms debe coincidir con la duración de la transición en tu CSS
        } 
        // 3. Si no hemos llegado al clon, solo avanza suavemente
        else if (currentSlide < totalItems - 1) {
             updateCarrusel(true);
        }
    }

    // Establece el temporizador para que el carrusel se mueva cada 2000 ms (2 segundos)
    let carruselInterval = setInterval(nextSlide, 2000);

    // Pausa/Reanuda el carrusel al pasar el mouse
    carruselSlides.addEventListener('mouseenter', () => {
        clearInterval(carruselInterval);
    });

    carruselSlides.addEventListener('mouseleave', () => {
        carruselInterval = setInterval(nextSlide, 2000);
    });

    // Asegura que el carrusel esté en la posición inicial al cargar
    updateCarrusel(false); 
});


/* ==================================== */
/* SCRIPT PARA MENÚ DESPLEGABLE (CLIC) */
/* ==================================== */

// Función para alternar la visibilidad del menú
function toggleDropdown(event) {
    // Previene que el navegador siga el enlace (href="#")
    event.preventDefault();

    // Selecciona el contenedor de la ventana desplegable
    const dropdownContent = document.querySelector('.dropdown-content');

    // Alterna la clase 'show' en el contenedor del menú
    dropdownContent.classList.toggle('show');
}

// Cierra el menú si el usuario hace clic en cualquier otro lugar de la página
window.addEventListener('click', function(event) {
    // Revisa si el clic no fue dentro del contenedor del dropdown
    const dropdown = document.querySelector('.dropdown');
    if (!dropdown.contains(event.target)) {
        // Si hay un menú desplegable visible, lo oculta
        const openDropdown = document.querySelector('.show');
        if (openDropdown) {
            openDropdown.classList.remove('show');
        }
    }
});


 // Función para alternar la visibilidad del menú
    function toggleDropdown(event) {
        // Previene que el navegador siga el enlace (href="#")
        event.preventDefault();

        // Selecciona el contenedor de la ventana desplegable
        const dropdownContent = document.querySelector('.dropdown-content');

        // Alterna la clase 'show' en el contenedor del menú
        dropdownContent.classList.toggle('show');
    }

    // Cierra el menú si el usuario hace clic en cualquier otro lugar de la página
    window.addEventListener('click', function(event) {
        // Revisa si el clic no fue dentro del contenedor del dropdown
        const dropdown = document.querySelector('.dropdown');
        if (dropdown && !dropdown.contains(event.target)) {
            // Si hay un menú desplegable visible, lo oculta
            const openDropdown = document.querySelector('.show');
            if (openDropdown) {
                openDropdown.classList.remove('show');
            }
        }
    });