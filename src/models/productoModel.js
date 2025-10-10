const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    descripcion: String,
    precio: {type: Number, required: true},
    stock: {type: Number, default: 0},
    //Ruta de la imagen del producto
    imagenURL: {type: String, default: 'img/acquaNegrowebp.webp'}
});

module.exports = mongoose.model("Producto", productoSchema);