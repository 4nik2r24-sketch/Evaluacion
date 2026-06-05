const express = require('express');
const app = express();
const loggerMiddleware = require('./middlewares/logger.middleware');
const productoRoutes = require('./routes/producto.routes');


app.use(express.json()); 
app.use(express.static('public')); 
app.use(loggerMiddleware); 

app.use('/items', productoRoutes);


app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${3000}`);
});