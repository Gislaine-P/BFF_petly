import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
// ----
import { requireRole } from '../middlewares/role.middleware.js';
// ----
import {
  postPedido,
  confirmarPago,
  retornoWebpay,
  getPedidosPendientesSag,
  aprobarSagPedido,
  getPedidoPendienteUsuario,
  iniciarPagoPorId,
  getPedidosPorUsuario,
  getPedidoPorId,
} from '../controllers/pedido.controller.js';

const router = Router();

router.post('/', authenticateToken, postPedido);
router.post('/iniciar-pago', authenticateToken, postPedido);
router.post('/:idPedido/iniciar-pago', authenticateToken, iniciarPagoPorId);
router.post('/confirmar-pago', authenticateToken, confirmarPago);
router.post('/retorno-webpay', retornoWebpay);
// ----
router.get('/pendientes-sag', authenticateToken, requireRole('admin'), getPedidosPendientesSag);
router.patch('/:idPedido/aprobar-sag', authenticateToken, requireRole('admin'), aprobarSagPedido);
// ----
router.get('/usuario/:idUsuario/pendiente', authenticateToken, getPedidoPendienteUsuario);
router.get('/usuario/:idUsuario', authenticateToken, getPedidosPorUsuario);
router.get('/:id', authenticateToken, getPedidoPorId);

export default router;