import { prisma } from '../config/db.js';

export class CartService {
  static async getCart(userId: string) {
    const items = await prisma.cartItem.findMany({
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

    const total = (items as any[]).reduce((acc: number, item: any) => acc + (Number(item?.project?.price) || 0), 0);

    return {
      items: (items as any[]).map((i: any) => i.project),
      itemCount: items.length,
      totalAmount: total,
      currency: 'INR',
    };
  }

  static async addToCart(userId: string, projectId: string) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new Error('Project not found');
    }

    const existing = await prisma.cartItem.findUnique({
      where: {
        userId_projectId: { userId, projectId },
      },
    });

    if (existing) {
      return { inCart: true, message: 'Item already in cart' };
    }

    await prisma.cartItem.create({
      data: { userId, projectId },
    });

    return { inCart: true, message: 'Item added to cart' };
  }

  static async removeFromCart(userId: string, projectId: string) {
    await prisma.cartItem.deleteMany({
      where: { userId, projectId },
    });

    return { inCart: false, message: 'Item removed from cart' };
  }

  static async clearCart(userId: string) {
    await prisma.cartItem.deleteMany({
      where: { userId },
    });

    return { message: 'Cart cleared' };
  }
}

