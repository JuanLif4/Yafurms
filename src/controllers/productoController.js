const Producto = require("../models/productoModel");

// Obtener todos los productos, con soporte para filtrar por marca
exports.obtenerProductos = async(req, res) => {
  try{
    const { marca } = req.query; //Obener el parametro de consulta 'marca'
    const filtro = {};

    //Si el usuario proporcionó una marca, agregarla al filtro
    if (marca) {
      // Usamos una expresión regular para buscar el nombre de la marca
      // en el campo 'nombre' del producto, ignorando mayúsculas y minúsculas ('i').
      filtro.nombre = { $regex: marca, $options: 'i'};
    }

    //Usamos el objeto filtro en la busqueda. Si esta vacío, se obtienen todos los productos.
    const productos = await Producto.find(filtro);
    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ message: "Error al obtener productos" });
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
