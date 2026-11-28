import { Router } from 'express';
import { CartController } from '../controllers/cart.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', CartController.getCart);
router.post('/add', CartController.add);
router.delete('/remove/:projectId', CartController.remove);
router.delete('/clear', CartController.clear);

export default router;

