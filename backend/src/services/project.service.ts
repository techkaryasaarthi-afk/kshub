import { prisma } from '../config/db.js';
import { CreateProjectInput, ProjectQueryInput } from '../validators/project.validator.js';

export class ProjectService {
  static async getProjects(params: ProjectQueryInput) {
    const page = Math.max(1, parseInt(params.page || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(params.limit || '12', 10)));
    const skip = (page - 1) * limit;

    const where: any = {
      status: 'PUBLISHED',
    };

    if (params.search) {
      where.OR = [
        { title: { contains: params.search } },
        { shortDescription: { contains: params.search } },
        { description: { contains: params.search } },
        { tags: { contains: params.search } },
      ];
    }

    if (params.category) {
      where.category = {
        slug: params.category,
      };
    }

    if (params.tag) {
      where.tags = {
        contains: params.tag,
      };
    }

    if (params.isFree === 'true') {
      where.isFree = true;
    }

    if (params.minPrice || params.maxPrice) {
      where.price = {};
      if (params.minPrice) where.price.gte = parseFloat(params.minPrice);
      if (params.maxPrice) where.price.lte = parseFloat(params.maxPrice);
    }

    let orderBy: any = { createdAt: 'desc' };
    if (params.sort === 'price-asc') orderBy = { price: 'asc' };
    if (params.sort === 'price-desc') orderBy = { price: 'desc' };
    if (params.sort === 'rating') orderBy = { rating: 'desc' };
    if (params.sort === 'popular') orderBy = { downloadsCount: 'desc' };

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          category: {
            select: { id: true, name: true, slug: true },
          },
          creator: {
            select: { id: true, name: true, avatar: true, headline: true },
          },
        },
      }),
      prisma.project.count({ where }),
    ]);

    return {
      projects,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async getProjectBySlug(slug: string) {
    const project = await prisma.project.findUnique({
      where: { slug },
      include: {
        category: true,
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
            headline: true,
            bio: true,
            createdAt: true,
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    if (!project) {
      throw new Error('Project not found');
    }

    // Increment views count asynchronously
    prisma.project.update({
      where: { id: project.id },
      data: { viewsCount: { increment: 1 } },
    }).catch(() => {});

    return project;
  }

  static async getFeatured() {
    return prisma.project.findMany({
      where: { isFeatured: true, status: 'PUBLISHED' },
      take: 6,
      include: {
        category: true,
        creator: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
  }

  static async getTrending() {
    return prisma.project.findMany({
      where: { isTrending: true, status: 'PUBLISHED' },
      take: 6,
      orderBy: { downloadsCount: 'desc' },
      include: {
        category: true,
        creator: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
  }

  static async searchSuggestions(query: string) {
    if (!query || query.trim().length < 2) return [];

    return prisma.project.findMany({
      where: {
        status: 'PUBLISHED',
        OR: [
          { title: { contains: query } },
          { tags: { contains: query } },
        ],
      },
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        price: true,
        currency: true,
        category: {
          select: { name: true, slug: true },
        },
      },
    });
  }

  static async createProject(creatorId: string, data: CreateProjectInput) {
    const slugBase = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    const slug = `${slugBase}-${Date.now().toString(36)}`;

    return prisma.project.create({
      data: {
        ...data,
        slug,
        creatorId,
        status: 'PENDING_REVIEW', // Enters admin moderation queue
      },
      include: {
        category: true,
      },
    });
  }

  static async getMyListings(creatorId: string) {
    const projects = await prisma.project.findMany({
      where: { creatorId },
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        _count: { select: { reviews: true, orderItems: true } },
      },
    });

    const totalSales = (projects as any[]).reduce((acc: number, p: any) => acc + (Number(p?.downloadsCount) || 0), 0);
    const totalEarnings = (projects as any[]).reduce((acc: number, p: any) => acc + ((Number(p?.downloadsCount) || 0) * ((Number(p?.price) || 0) * 0.9)), 0);

    return {
      projects,
      stats: {
        totalListings: projects.length,
        totalSales,
        totalEarnings,
        pendingReviewCount: (projects as any[]).filter((p: any) => p?.status === 'PENDING_REVIEW').length,
        activeCount: (projects as any[]).filter((p: any) => p?.status === 'PUBLISHED').length,
      },
    };
  }

  static async updateProject(creatorId: string, projectId: string, data: Partial<CreateProjectInput>) {
    const existing = await prisma.project.findUnique({ where: { id: projectId } });
    if (!existing) throw new Error('Project not found');
    if (existing.creatorId !== creatorId) throw new Error('Not authorized to edit this listing');

    return prisma.project.update({
      where: { id: projectId },
      data: {
        ...data,
        status: 'PENDING_REVIEW', // re-enters review upon update
      },
      include: { category: true },
    });
  }

  static async deleteProject(creatorId: string, projectId: string) {
    const existing = await prisma.project.findUnique({ where: { id: projectId } });
    if (!existing) throw new Error('Project not found');
    if (existing.creatorId !== creatorId) throw new Error('Not authorized to delete this listing');

    return prisma.project.delete({ where: { id: projectId } });
  }

  static async addReview(userId: string, projectId: string, rating: number, comment: string) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) throw new Error('Project not found');

    // Create review
    const review = await prisma.review.create({
      data: {
        userId,
        projectId,
        rating: Math.min(5, Math.max(1, rating)),
        comment,
      },
      include: {
        user: { select: { id: true, name: true, avatar: true } },
      },
    });

    // Recalculate average rating
    const allReviews = await prisma.review.findMany({ where: { projectId } });
    const avg = allReviews.length > 0 
      ? (allReviews as any[]).reduce((acc: number, r: any) => acc + (Number(r?.rating) || 0), 0) / allReviews.length
      : 5.0;

    await prisma.project.update({
      where: { id: projectId },
      data: {
        rating: parseFloat(avg.toFixed(1)),
        ratingCount: allReviews.length,
      },
    });

    return review;
  }
}

