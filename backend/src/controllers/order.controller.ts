import { Response } from 'express';
import { OrderService } from '../services/order.service.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class OrderController {
  static async checkout(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { projectIds, paymentMethod } = req.body;
      const order = await OrderService.checkout(req.user.userId, projectIds, paymentMethod);
      return successResponse(res, order, 'Order processed successfully', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Checkout failed', 400);
    }
  }

  static async createRazorpayOrder(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { projectIds } = req.body;
      const data = await OrderService.createRazorpayOrder(req.user.userId, projectIds);
      return successResponse(res, data, 'Razorpay order created successfully', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to initialize Razorpay checkout', 400);
    }
  }

  static async verifyRazorpayPayment(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

      if (!orderId || !razorpayOrderId || !razorpayPaymentId) {
        return errorResponse(res, 'Missing required payment verification parameters', 400);
      }

      const order = await OrderService.verifyRazorpayPayment(req.user.userId, {
        orderId,
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
      });

      return successResponse(res, order, 'Payment verified and escrow locked successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Payment verification failed', 400);
    }
  }

  static async cancelPendingRazorpayOrder(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { orderId } = req.body;
      if (!orderId) return errorResponse(res, 'orderId is required', 400);
      const result = await OrderService.cancelPendingRazorpayOrder(req.user.userId, orderId);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Unable to cancel pending checkout', 400);
    }
  }

  static async getOrders(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const orders = await OrderService.getUserOrders(req.user.userId);
      return successResponse(res, orders, 'Orders fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async getPurchases(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const purchases = await OrderService.getUserPurchases(req.user.userId);
      return successResponse(res, purchases, 'Purchases fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async confirmDelivery(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { orderId } = req.params;
      const result = await OrderService.confirmDelivery(req.user.userId, orderId);
      return successResponse(res, result.order, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to release escrow', 400);
    }
  }

  static async getSecureDownloadToken(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { orderId, projectId } = req.params;
      const tokenData = await OrderService.getSecureDownloadToken(req.user.userId, orderId, projectId);
      return successResponse(res, tokenData, 'Expiring secure download link generated');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to generate download token', 403);
    }
  }

  static async downloadFile(req: AuthenticatedRequest, res: Response) {
    try {
      const { orderId, projectId } = req.params;
      const token = req.query.token as string;
      const expires = req.query.expires as string;
      const uid = req.query.uid as string;

      if (!token) return errorResponse(res, 'Secure token missing or expired', 403);

      const fileResult = await OrderService.verifyAndGetFile({
        orderId,
        projectId,
        token,
        expires,
        uid,
      });

      res.setHeader('Content-Disposition', `attachment; filename="${fileResult.fileName}"`);
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.send(fileResult.fileContent);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Secure download failed', 403);
    }
  }

  static async getInvoice(req: AuthenticatedRequest, res: Response) {
    try {
      const { orderId } = req.params;
      const userId = req.user?.userId;
      const invoice = await OrderService.getInvoice(orderId, userId);
      return successResponse(res, invoice, 'Invoice retrieved successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Invoice retrieval failed', 404);
    }
  }

  static async createWalletTopup(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { amount } = req.body;
      const data = await OrderService.createWalletTopupOrder(req.user.userId, Number(amount));
      return successResponse(res, data, 'Wallet top-up order created', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to initialize wallet top-up', 400);
    }
  }

  static async verifyWalletTopup(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { razorpayOrderId, razorpayPaymentId, razorpaySignature, amount } = req.body;
      const result = await OrderService.verifyWalletTopup(req.user.userId, {
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        amount: Number(amount),
      });
      return successResponse(res, result, 'Wallet funds credited successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Wallet top-up verification failed', 400);
    }
  }

  static async handleWebhook(req: AuthenticatedRequest, res: Response) {
    try {
      const signature = req.headers['x-razorpay-signature'] as string;
      const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      const result = await OrderService.handleRazorpayWebhook(rawBody, signature || '');
      return res.status(200).json(result);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }
}
