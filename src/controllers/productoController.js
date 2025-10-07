const Producto = require("../models/productoModel");

// Obtener todos los productos
exports.obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los productos" });
  }
};

// Crear un producto nuevo
exports.crearProducto = async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.json({ message: "Producto creado", producto: nuevoProducto });
  } catch (error) {
    res.status(500).json({ message: "Error al crear el producto" });
  }
};
