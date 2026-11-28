import { prisma } from '../config/db.js';

export class CategoryService {
  static async getAllCategories() {
    return prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { projects: true },
        },
      },
    });
  }

  static async getCategoryBySlug(slug: string) {
    const category = await prisma.category.findUnique({
      where: { slug },
      include: {
        projects: {
          where: { status: 'PUBLISHED' },
          take: 10,
          include: {
            creator: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    if (!category) {
      throw new Error('Category not found');
    }

    return category;
  }
}

