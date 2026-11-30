import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { errorResponse } from '../utils/response.js';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[Error Middleware]:', err);

  if (err instanceof ZodError) {
    const formattedErrors = (err.errors as any[]).map((e: any) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    errorResponse(res, 'Validation failed', 400, formattedErrors);
    return;
  }

  const message = err.message || 'Internal Server Error';
  errorResponse(res, message, 500);
};

