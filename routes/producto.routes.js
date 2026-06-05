const express = require('express');
const router = express.Router();
const controller = require('../controllers/producto.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/', controller.listar);
router.get('/:id', controller.obtenerDetalle);

router.post('/', authMiddleware, controller.crear);
router.put('/:id', authMiddleware, controller.actualizar);

module.exports = router;