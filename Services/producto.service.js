const ProductoData = require('../data/producto.data');

module.exports = {
    obtenerTodos: () => {
        return ProductoData.findAll();
    },
    obtenerPorId: (id) => {
        const producto = ProductoData.findById(id);
        if (!producto) throw new Error('NOT_FOUND');
        return producto;
    },
    crearProducto: (datos) => {
        if (datos.precio < 0) throw new Error('BAD_REQUEST');
        return ProductoData.create(datos);
    },
    actualizarProducto: (id, datos) => {
        const productoActualizado = ProductoData.update(id, datos);
        if (!productoActualizado) throw new Error('NOT_FOUND');
        return productoActualizado;
    }
};