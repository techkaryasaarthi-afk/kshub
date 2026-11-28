import { Request, Response } from 'express';
import { ProjectService } from '../services/project.service.js';
import { createProjectSchema, projectQuerySchema } from '../validators/project.validator.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export class ProjectController {
  static async getProjects(req: Request, res: Response) {
    try {
      const query = projectQuerySchema.parse(req.query);
      const result = await ProjectService.getProjects(query);
      return successResponse(res, result, 'Projects retrieved successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to fetch projects', 400);
    }
  }

  static async getProjectBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const project = await ProjectService.getProjectBySlug(slug);
      return successResponse(res, project, 'Project retrieved successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Project not found', 404);
    }
  }

  static async getFeatured(_req: Request, res: Response) {
    try {
      const featured = await ProjectService.getFeatured();
      return successResponse(res, featured, 'Featured projects fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async getTrending(_req: Request, res: Response) {
    try {
      const trending = await ProjectService.getTrending();
      return successResponse(res, trending, 'Trending projects fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async searchSuggestions(req: Request, res: Response) {
    try {
      const query = (req.query.q as string) || '';
      const suggestions = await ProjectService.searchSuggestions(query);
      return successResponse(res, suggestions, 'Search suggestions fetched');
    } catch (err: any) {
      return errorResponse(res, err.message, 500);
    }
  }

  static async createProject(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Unauthorized', 401);
      }
      const validated = createProjectSchema.parse(req.body);
      const project = await ProjectService.createProject(req.user.userId, validated);
      return successResponse(res, project, 'Project submitted for review', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to create project', 400);
    }
  }

  static async getMyListings(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const result = await ProjectService.getMyListings(req.user.userId);
      return successResponse(res, result, 'Listings fetched successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to fetch listings', 500);
    }
  }

  static async updateProject(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { id } = req.params;
      const project = await ProjectService.updateProject(req.user.userId, id, req.body);
      return successResponse(res, project, 'Listing updated successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to update listing', 400);
    }
  }

  static async deleteProject(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { id } = req.params;
      await ProjectService.deleteProject(req.user.userId, id);
      return successResponse(res, null, 'Listing deleted successfully');
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to delete listing', 400);
    }
  }

  static async addReview(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) return errorResponse(res, 'Unauthorized', 401);
      const { id } = req.params;
      const { rating, comment } = req.body;
      if (!rating || !comment) return errorResponse(res, 'Rating and comment are required', 400);
      const review = await ProjectService.addReview(req.user.userId, id, parseInt(rating, 10), comment);
      return successResponse(res, review, 'Review added successfully', 201);
    } catch (err: any) {
      return errorResponse(res, err.message || 'Failed to add review', 400);
    }
  }
}

