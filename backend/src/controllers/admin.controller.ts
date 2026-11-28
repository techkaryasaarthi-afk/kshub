import { Response } from 'express';
import { AdminService } from '../services/admin.service.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class AdminController {
  static async getModerationQueue(req: AuthenticatedRequest, res: Response) {
    try {
      const queue = await AdminService.getModerationQueue();
      return successResponse(res, queue, 'Moderation queue fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async approveProject(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const project = await AdminService.approveProject(id);
      return successResponse(res, project, 'Project approved and published');
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async rejectProject(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      const project = await AdminService.rejectProject(id, reason);
      return successResponse(res, project, 'Project rejected');
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async getUsers(req: AuthenticatedRequest, res: Response) {
    try {
      const { search, role, status } = req.query as any;
      const users = await AdminService.getUsers({ search, role, status });
      return successResponse(res, users, 'Users fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async updateUserStatus(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status || !['ACTIVE', 'SUSPENDED'].includes(status)) {
        return errorResponse(res, 'Valid status is required', 400);
      }
      const user = await AdminService.updateUserStatus(id, status);
      return successResponse(res, user, `User account ${status.toLowerCase()}`);
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async updateUserKyc(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const { kycStatus } = req.body;
      if (!kycStatus || !['VERIFIED', 'REJECTED', 'PENDING'].includes(kycStatus)) {
        return errorResponse(res, 'Valid KYC status is required', 400);
      }
      const user = await AdminService.updateUserKyc(id, kycStatus);
      return successResponse(res, user, `Seller KYC set to ${kycStatus}`);
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async getEscrowOrders(req: AuthenticatedRequest, res: Response) {
    try {
      const orders = await AdminService.getEscrowOrders();
      return successResponse(res, orders, 'Escrow orders fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async forceReleaseEscrow(req: AuthenticatedRequest, res: Response) {
    try {
      const { orderId } = req.params;
      const result = await AdminService.forceReleaseEscrow(orderId);
      return successResponse(res, result.order, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async getPayoutRequests(req: AuthenticatedRequest, res: Response) {
    try {
      const payouts = await AdminService.getPayoutRequests();
      return successResponse(res, payouts, 'Payout requests fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async requestPayout(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { amount, payoutMethod, payoutDetails } = req.body;
      if (!amount || amount <= 0) return errorResponse(res, 'Valid amount is required', 400);

      const request = await AdminService.requestPayout(
        req.user.userId,
        parseFloat(amount),
        payoutMethod,
        payoutDetails
      );
      return successResponse(res, request, 'Payout request submitted to admin', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Payout request failed', 400);
    }
  }

  static async processPayout(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      if (!status || !['APPROVED', 'REJECTED'].includes(status)) {
        return errorResponse(res, 'Valid status is required', 400);
      }
      const result = await AdminService.processPayout(id, status, notes);
      return successResponse(res, result, `Payout ${status.toLowerCase()} successfully`);
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async getAnalytics(req: AuthenticatedRequest, res: Response) {
    try {
      const analytics = await AdminService.getPlatformAnalytics();
      return successResponse(res, analytics, 'Platform analytics fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }
}
