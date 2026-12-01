import { Router } from 'express';
import { OrderController } from '../controllers/order.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

// Public download with query token
router.get('/:orderId/download-file/:projectId', OrderController.downloadFile);

// Public Razorpay Webhook endpoint
router.post('/razorpay-webhook', OrderController.handleWebhook);

router.use(authenticate);

router.post('/checkout', OrderController.checkout);
router.post('/create-razorpay-order', OrderController.createRazorpayOrder);
router.post('/verify-razorpay-payment', OrderController.verifyRazorpayPayment);
router.post('/cancel-pending-razorpay-order', OrderController.cancelPendingRazorpayOrder);
router.post('/wallet/create-topup', OrderController.createWalletTopup);
router.post('/wallet/verify-topup', OrderController.verifyWalletTopup);
router.get('/', OrderController.getOrders);
router.get('/purchases', OrderController.getPurchases);
router.post('/:orderId/confirm-delivery', OrderController.confirmDelivery);
router.get('/:orderId/download-token/:projectId', OrderController.getSecureDownloadToken);
router.get('/:orderId/invoice', OrderController.getInvoice);

export default router;

