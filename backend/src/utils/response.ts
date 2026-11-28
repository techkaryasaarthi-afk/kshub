import { Response } from 'express';

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string | unknown;
}

export const successResponse = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200
): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  message = 'Internal server error',
  statusCode = 500,
  error?: unknown
): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: error || undefined,
  });
};

