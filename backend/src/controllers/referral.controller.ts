import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';
import { ReferralService } from '../services/referral.service.js';
import { errorResponse, successResponse } from '../utils/response.js';

export class ReferralController {
  static async getMySummary(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const summary = await ReferralService.getMySummary(req.user.userId);
      return successResponse(res, summary, 'Referral wallet fetched successfully');
    } catch (error: any) {
      return errorResponse(res, error.message || 'Unable to load referral wallet', 500);
    }
  }
}
