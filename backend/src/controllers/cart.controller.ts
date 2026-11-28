import { Response } from 'express';
import { CartService } from '../services/cart.service.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class CartController {
  static async getCart(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const cart = await CartService.getCart(req.user.userId);
      return successResponse(res, cart, 'Cart retrieved successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async add(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { projectId } = req.body;
      if (!projectId) return errorResponse(res, 'projectId is required', 400);

      const result = await CartService.addToCart(req.user.userId, projectId);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message, 400);
    }
  }

  static async remove(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { projectId } = req.params;
      const result = await CartService.removeFromCart(req.user.userId, projectId);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async clear(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const result = await CartService.clearCart(req.user.userId);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }
}

