import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Seller payout request route (accessible by authenticated sellers)
router.post('/payouts/request', authenticate, AdminController.requestPayout);

// All other admin management endpoints require ADMIN role
router.use(authenticate, requireRole(['ADMIN']));

// Moderation Queue
router.get('/projects/pending', AdminController.getModerationQueue);
router.post('/projects/:id/approve', AdminController.approveProject);
router.post('/projects/:id/reject', AdminController.rejectProject);

// User Management
router.get('/users', AdminController.getUsers);
router.put('/users/:id/status', AdminController.updateUserStatus);
router.put('/users/:id/kyc', AdminController.updateUserKyc);

// Escrow & Payout Management
router.get('/escrow/orders', AdminController.getEscrowOrders);
router.post('/escrow/:orderId/release', AdminController.forceReleaseEscrow);
router.get('/payouts', AdminController.getPayoutRequests);
router.post('/payouts/:id/process', AdminController.processPayout);

// Platform Analytics
router.get('/analytics', AdminController.getAnalytics);

export default router;
