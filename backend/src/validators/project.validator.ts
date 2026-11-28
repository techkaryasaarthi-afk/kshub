import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  shortDescription: z.string().min(10, 'Short description must be at least 10 characters'),
  description: z.string().min(20, 'Detailed description must be at least 20 characters'),
  price: z.number().min(0, 'Price must be 0 or greater'),
  currency: z.string().default('INR'),
  categoryId: z.string().min(1, 'Category ID is required'),
  tags: z.string().optional().default(''),
  techStack: z.string().optional().default(''),
  githubRepoUrl: z.string().url().optional().or(z.literal('')),
  licenseType: z.enum(['PERSONAL', 'COMMERCIAL']).default('PERSONAL'),
  previewUrl: z.string().url().optional().or(z.literal('')),
  previewPages: z.string().optional().default(''),
  fileUrl: z.string().optional().or(z.literal('')),
  fileType: z.string().optional().default('ZIP'),
  fileSize: z.string().optional().default('10 MB'),
  isFree: z.boolean().optional().default(false),
});

export const projectQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
  isFree: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  sort: z.enum(['newest', 'price-asc', 'price-desc', 'rating', 'popular']).optional().default('newest'),
  page: z.string().optional().default('1'),
  limit: z.string().optional().default('12'),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type ProjectQueryInput = z.infer<typeof projectQuerySchema>;

