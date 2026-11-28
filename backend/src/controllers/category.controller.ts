import { Request, Response } from 'express';
import { CategoryService } from '../services/category.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class CategoryController {
  static async getAll(_req: Request, res: Response) {
    try {
      const categories = await CategoryService.getAllCategories();
      return successResponse(res, categories, 'Categories fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async getBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const category = await CategoryService.getCategoryBySlug(slug);
      return successResponse(res, category, 'Category fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message, 404);
    }
  }
}

