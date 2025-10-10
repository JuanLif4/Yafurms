// src/routes/productoRoutes.js
const express = require('express');
const router = express.Router();

// 💡 CAMBIO CLAVE: Importación de funciones individuales del controlador
// Asegúrate de que los nombres coincidan exactamente con lo que exportas
const { obtenerProductos, crearProducto } = require('../controllers/productoController'); 

// Ruta para GET /api/productos
// El handler (obtenerProductos) debe ser una función, que es lo que importamos
router.get('/', obtenerProductos); 

// Ruta para POST /api/productos
router.post('/', crearProducto);

module.exports = router;