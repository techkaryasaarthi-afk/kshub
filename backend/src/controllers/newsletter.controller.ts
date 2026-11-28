import { Request, Response } from 'express';
import { NewsletterService } from '../services/newsletter.service.js';
import { newsletterSchema } from '../validators/newsletter.validator.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class NewsletterController {
  static async subscribe(req: Request, res: Response) {
    try {
      const validated = newsletterSchema.parse(req.body);
      const result = await NewsletterService.subscribe(validated.email);
      return successResponse(res, result, result.message, 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Subscription failed', 400);
    }
  }
}

