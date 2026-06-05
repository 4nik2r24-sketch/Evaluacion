module.exports = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    
    if (!apiKey) {
        return res.status(401).json({ error: "Acceso denegado. Se requiere API Key en el header 'x-api-key'." });
    }
    
    if (apiKey !== 'secreto-123') {
        return res.status(403).json({ error: "API Key inválida. No tienes permisos para esta acción." });
    }
    
    next(); 
};