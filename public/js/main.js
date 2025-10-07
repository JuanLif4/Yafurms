fetch("/api/productos")
    .then(res => res.json())
    .then(data => {
        const cont = document.getElementById("productos");
        cont.innerHTML = data.map(p => `
            <p>${p.nombre} - $${p.precio} - Stock: ${p.stock}</p>
        `).join("");
    })
    .catch(err => console.error(err));