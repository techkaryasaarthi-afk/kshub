import { Response } from 'express';
import { AuthService } from '../services/auth.service.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class AuthController {
  static async register(req: AuthenticatedRequest, res: Response) {
    try {
      const validated = registerSchema.parse(req.body);
      const result = await AuthService.register(validated);
      return successResponse(res, result, 'Registration successful', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Registration failed', 400);
    }
  }

  static async login(req: AuthenticatedRequest, res: Response) {
    try {
      const validated = loginSchema.parse(req.body);
      const result = await AuthService.login(validated);
      return successResponse(res, result, 'Login successful');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Login failed', 401);
    }
  }

  static async getMe(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Unauthorized', 401);
      }
      const user = await AuthService.getProfile(req.user.userId);
      return successResponse(res, user, 'Profile fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to fetch profile', 500);
    }
  }

  static async getDashboard(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Unauthorized', 401);
      }
      const dashboard = await AuthService.getDashboard(req.user.userId);
      return successResponse(res, dashboard, 'Dashboard data fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to fetch dashboard', 500);
    }
  }

  static async sendOtp(req: AuthenticatedRequest, res: Response) {
    try {
      const { email, referralCode } = req.body;
      if (!email) return errorResponse(res, 'Email is required', 400);
      const result = await AuthService.sendOtp(email, referralCode);
      return successResponse(res, result, result.message);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to send OTP', 400);
    }
  }

  static async verifyOtp(req: AuthenticatedRequest, res: Response) {
    try {
      const { email, otp, role } = req.body;
      if (!email || !otp) return errorResponse(res, 'Email and OTP are required', 400);
      const result = await AuthService.verifyOtp(email, otp, role);
      return successResponse(res, result, 'Verification successful');
    } catch (err: any) {
      return errorResponse(res, err.message || 'OTP verification failed', 400);
    }
  }

  static async googleAuth(req: AuthenticatedRequest, res: Response) {
    try {
      const { credential, idToken, email, name, avatar, role } = req.body;
      if (!credential && !idToken && !email) {
        return errorResponse(res, 'Google credential token or email is required', 400);
      }
      const result = await AuthService.googleAuth({ credential, idToken, email, name, avatar, role });
      return successResponse(res, result, 'Google authentication successful');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Google authentication failed', 400);
    }
  }

  static async updateKyc(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { panNumber, upiId, bankAccountNumber, bankIfsc, bankAccountName } = req.body;
      if (!panNumber || !upiId || !bankAccountNumber || !bankIfsc) {
        return errorResponse(res, 'PAN, UPI, Account Number, and IFSC are required', 400);
      }
      const result = await AuthService.updateKyc(req.user.userId, {
        panNumber,
        upiId,
        bankAccountNumber,
        bankIfsc,
        bankAccountName: bankAccountName || req.user.email,
      });
      return successResponse(res, result, 'KYC details updated successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to update KYC details', 500);
    }
  }

  static async getCreatorProfile(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const profile = await AuthService.getCreatorProfile(id);
      return successResponse(res, profile, 'Creator profile fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to fetch creator profile', 404);
    }
  }
}

