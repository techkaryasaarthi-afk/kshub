import { Response } from 'express';
import { WishlistService } from '../services/wishlist.service.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class WishlistController {
  static async getWishlist(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const items = await WishlistService.getWishlist(req.user.userId);
      return successResponse(res, items, 'Wishlist fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async toggle(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { projectId } = req.body;
      if (!projectId) return errorResponse(res, 'projectId is required', 400);

      const result = await WishlistService.toggle(req.user.userId, projectId);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }
}

