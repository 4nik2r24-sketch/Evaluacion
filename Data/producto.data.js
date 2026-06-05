let productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Mouse", precio: 25 }
];

let currentId = 3;

module.exports = {
    findAll: () => productos,
    findById: (id) => productos.find(p => p.id === parseInt(id)),
    create: (productoData) => {
        const nuevoProducto = { id: currentId++, ...productoData };
        productos.push(nuevoProducto);
        return nuevoProducto;
    },
    update: (id, productoData) => {
        const index = productos.findIndex(p => p.id === parseInt(id));
        if (index === -1) return null;
        productos[index] = { ...productos[index], ...productoData };
        return productos[index];
    }
};