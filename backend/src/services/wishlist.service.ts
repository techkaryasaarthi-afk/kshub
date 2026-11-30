import { prisma } from '../config/db.js';

export class WishlistService {
  static async getWishlist(userId: string) {
    const items = await prisma.wishlistItem.findMany({
      where: { userId },
      include: {
        project: {
          include: {
            category: true,
            creator: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return (items as any[]).map((item: any) => item.project);
  }

  static async toggle(userId: string, projectId: string) {
    const existing = await prisma.wishlistItem.findUnique({
      where: {
        userId_projectId: { userId, projectId },
      },
    });

    if (existing) {
      await prisma.wishlistItem.delete({
        where: { id: existing.id },
      });
      return { isInWishlist: false, message: 'Removed from wishlist' };
    } else {
      await prisma.wishlistItem.create({
        data: { userId, projectId },
      });
      return { isInWishlist: true, message: 'Added to wishlist' };
    }
  }
}

