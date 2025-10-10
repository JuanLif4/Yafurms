const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path"); // 👈 NECESARIO PARA RUTAS ABSOLUTAS

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// 1. SERVIR ARCHIVOS ESTÁTICOS: 
// Sube un nivel ('..') desde 'src' para encontrar la carpeta 'public'
app.use(express.static(path.join(__dirname, '..', 'public'))); 

// Rutas de API
app.use("/api/productos", require("./routes/productoRoutes"));

// 2. RUTA RAÍZ: Servir el index.html
// Sube un nivel ('..') y luego apunta al archivo index.html dentro de 'public'
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html')); 
});

module.exports = app;