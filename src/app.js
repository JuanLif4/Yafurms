const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // sirve para la carpeta de frontend

// Rutas de API
app.use("/api/productos", require("./routes/productoRoutes"));

// Ruta raiz
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/..public/index.html");
});

module.exports = app;