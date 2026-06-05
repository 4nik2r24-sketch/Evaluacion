const ProductoService = require('../services/producto.service');

module.exports = {
    listar: (req, res) => {
        try {
            const items = ProductoService.obtenerTodos();
            res.status(200).json(items);
        } catch (error) {
            res.status(500).json({ error: "Error interno del servidor" });
        }
    },
    obtenerDetalle: (req, res) => {
        try {
            const item = ProductoService.obtenerPorId(req.params.id);
            res.status(200).json(item);
        } catch (error) {
            if (error.message === 'NOT_FOUND') return res.status(404).json({ error: "Producto no encontrado" });
            res.status(500).json({ error: "Error interno" });
        }
    },
    crear: (req, res) => {
        try {
            const { nombre, precio } = req.body;
            
            if (!nombre || precio === undefined) {
                return res.status(400).json({ error: "Nombre y precio son requeridos" });
            }
            
            const nuevoItem = ProductoService.crearProducto({ nombre, precio: Number(precio) });
            res.status(201).json(nuevoItem);
        } catch (error) {
            if (error.message === 'BAD_REQUEST') return res.status(400).json({ error: "Datos inválidos" });
            res.status(500).json({ error: "Error interno" });
        }
    },
    actualizar: (req, res) => {
        try {
            const item = ProductoService.actualizarProducto(req.params.id, req.body);
            res.status(200).json(item);
        } catch (error) {
            if (error.message === 'NOT_FOUND') return res.status(404).json({ error: "Producto no encontrado para actualizar" });
            res.status(500).json({ error: "Error interno" });
        }
    }
};