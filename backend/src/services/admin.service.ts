import { prisma } from '../config/db.js';
import { Prisma } from '@prisma/client';

export class AdminService {
  private static async getUnspentReferralCredits(tx: Prisma.TransactionClient, userId: string) {
    const credits = await tx.referralWalletCredit.findMany({
      where: { userId },
      include: { redemptions: { select: { amount: true, status: true } } },
    });

    return credits.reduce((total, credit) => {
      const used = credit.redemptions
        .filter((redemption) => redemption.status === 'REDEEMED' || redemption.status === 'RESERVED')
        .reduce((sum, redemption) => sum + redemption.amount, 0);
      return total + Math.max(0, credit.amount - used);
    }, 0);
  }

  static async getModerationQueue() {
    return prisma.project.findMany({
      where: {
        status: { in: ['PENDING_REVIEW', 'REJECTED'] },
      },
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            kycStatus: true,
          },
        },
      },
    });
  }

  static async approveProject(projectId: string) {
    const project = await prisma.project.update({
      where: { id: projectId },
      data: {
        status: 'PUBLISHED',
        rejectionReason: null,
      },
      include: { category: true, creator: true },
    });
    return project;
  }

  static async rejectProject(projectId: string, reason: string) {
    const project = await prisma.project.update({
      where: { id: projectId },
      data: {
        status: 'REJECTED',
        rejectionReason: reason || 'Submission did not meet quality or originality standards',
      },
      include: { category: true, creator: true },
    });
    return project;
  }

  static async getUsers(query?: { search?: string; role?: string; status?: string }) {
    const where: any = {};
    if (query?.search) {
      where.OR = [
        { name: { contains: query.search } },
        { email: { contains: query.search } },
      ];
    }
    if (query?.role && query.role !== 'ALL') {
      where.role = query.role;
    }
    if (query?.status && query.status !== 'ALL') {
      where.status = query.status;
    }

    return prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        avatar: true,
        headline: true,
        walletBalance: true,
        panNumber: true,
        upiId: true,
        bankAccountNumber: true,
        bankIfsc: true,
        bankAccountName: true,
        kycStatus: true,
        createdAt: true,
        _count: {
          select: {
            projects: true,
            orders: true,
          },
        },
      },
    });
  }

  static async updateUserStatus(userId: string, status: 'ACTIVE' | 'SUSPENDED') {
    return prisma.user.update({
      where: { id: userId },
      data: { status },
      select: { id: true, name: true, email: true, status: true },
    });
  }

  static async updateUserKyc(userId: string, kycStatus: 'VERIFIED' | 'REJECTED' | 'PENDING') {
    return prisma.user.update({
      where: { id: userId },
      data: { kycStatus },
      select: { id: true, name: true, email: true, kycStatus: true, upiId: true, panNumber: true },
    });
  }

  static async getEscrowOrders() {
    return prisma.order.findMany({
      where: { escrowStatus: 'HELD' },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: {
          include: {
            project: {
              include: {
                creator: { select: { id: true, name: true, email: true, upiId: true } },
              },
            },
          },
        },
      },
    });
  }

  static async forceReleaseEscrow(orderId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            project: {
              include: { creator: true },
            },
          },
        },
      },
    });

    if (!order) throw new Error('Order not found');
    if (order.escrowStatus === 'RELEASED') return { message: 'Escrow already released', order };

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'COMPLETED',
        escrowStatus: 'RELEASED',
        escrowReleasedAt: new Date(),
      },
    });

    for (const item of order.items) {
      const creatorEarnings = item.price * 0.9;
      if (creatorEarnings > 0) {
        await prisma.user.update({
          where: { id: item.project.creatorId },
          data: { walletBalance: { increment: creatorEarnings } },
        });

        await prisma.walletTransaction.create({
          data: {
            userId: item.project.creatorId,
            amount: creatorEarnings,
            type: 'ESCROW_RELEASE',
            description: `Admin Escrow release for "${item.project.title}" (Order: ${order.orderNumber})`,
          },
        });
      }
    }

    return { message: 'Escrow forced release completed', order: updated };
  }

  static async getPayoutRequests() {
    return prisma.payoutRequest.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            walletBalance: true,
            upiId: true,
            panNumber: true,
            bankAccountNumber: true,
            bankIfsc: true,
            bankAccountName: true,
          },
        },
      },
    });
  }

  static async requestPayout(userId: string, amount: number, payoutMethod = 'UPI', payoutDetails?: string) {
    if (!Number.isFinite(amount) || amount <= 0) throw new Error('Payout amount must be greater than zero');

    return prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
        select: { walletBalance: true, upiId: true, bankAccountNumber: true },
      });
      if (!user) throw new Error('User not found');

      const [referralCredits, pendingPayouts] = await Promise.all([
        this.getUnspentReferralCredits(tx, userId),
        tx.payoutRequest.aggregate({
          where: { userId, status: 'PENDING' },
          _sum: { amount: true },
        }),
      ]);
      const withdrawableBalance = user.walletBalance - referralCredits - (pendingPayouts._sum.amount ?? 0);
      if (amount > withdrawableBalance) {
        throw new Error(`Insufficient withdrawable balance. Available: ${Math.max(0, withdrawableBalance)}`);
      }

      return tx.payoutRequest.create({
        data: {
          userId,
          amount,
          payoutMethod,
          payoutDetails: payoutDetails || user.upiId || user.bankAccountNumber || 'Direct Payout',
        },
      });
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  }

  static async processPayout(payoutId: string, status: 'APPROVED' | 'REJECTED', notes?: string) {
    return prisma.$transaction(async (tx) => {
      const payout = await tx.payoutRequest.findUnique({
        where: { id: payoutId },
        include: { user: { select: { id: true, walletBalance: true } } },
      });

      if (!payout) throw new Error('Payout request not found');
      if (payout.status !== 'PENDING') throw new Error('Payout request is already processed');

      if (status === 'APPROVED') {
        const [referralCredits, otherPendingPayouts] = await Promise.all([
          this.getUnspentReferralCredits(tx, payout.userId),
          tx.payoutRequest.aggregate({
            where: { userId: payout.userId, status: 'PENDING', id: { not: payoutId } },
            _sum: { amount: true },
          }),
        ]);
        const withdrawableBalance = payout.user.walletBalance - referralCredits - (otherPendingPayouts._sum.amount ?? 0);
        if (payout.amount > withdrawableBalance) {
          throw new Error('User has insufficient withdrawable creator earnings');
        }

        await tx.user.update({
          where: { id: payout.userId },
          data: { walletBalance: { decrement: payout.amount } },
        });

        await tx.walletTransaction.create({
          data: {
            userId: payout.userId,
            amount: -payout.amount,
            type: 'PAYOUT',
            description: `Payout processed via ${payout.payoutMethod} to ${payout.payoutDetails}`,
          },
        });
      }

      return tx.payoutRequest.update({
        where: { id: payoutId },
        data: {
          status,
          notes,
          processedAt: new Date(),
        },
      });
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  }

  static async getPlatformAnalytics() {
    const [
      totalUsers,
      totalProjects,
      pendingProjects,
      orders,
      categories,
    ] = await Promise.all([
      prisma.user.findMany({ select: { id: true, role: true, status: true } }),
      prisma.project.count({ where: { status: 'PUBLISHED' } }),
      prisma.project.count({ where: { status: 'PENDING_REVIEW' } }),
      prisma.order.findMany({ select: { totalAmount: true, platformFee: true, escrowStatus: true, status: true } }),
      prisma.category.findMany({
        include: {
          projects: {
            select: { id: true, downloadsCount: true, price: true },
          },
        },
      }),
    ]);

    const totalGMV = (orders as any[]).reduce((sum: number, o: any) => sum + (Number(o?.totalAmount) || 0), 0);
    const platformRevenue = (orders as any[]).reduce((sum: number, o: any) => sum + (Number(o?.platformFee) || 0), 0);
    const heldEscrow = (orders as any[]).filter((o: any) => o?.escrowStatus === 'HELD').reduce((sum: number, o: any) => sum + (Number(o?.totalAmount) || 0), 0);

    const categoryStats = (categories as any[]).map((cat: any) => {
      const downloads = ((cat?.projects || []) as any[]).reduce((acc: number, p: any) => acc + (Number(p?.downloadsCount) || 0), 0);
      const volume = ((cat?.projects || []) as any[]).reduce((acc: number, p: any) => acc + ((Number(p?.downloadsCount) || 0) * (Number(p?.price) || 0)), 0);
      return {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        projectCount: cat?.projects?.length || 0,
        totalDownloads: downloads,
        volume,
      };
    }).sort((a: any, b: any) => (Number(b?.totalDownloads) || 0) - (Number(a?.totalDownloads) || 0));

    return {
      overview: {
        totalGMV,
        platformRevenue,
        heldEscrow,
        totalOrders: orders.length,
        totalUsers: totalUsers.length,
        buyersCount: (totalUsers as any[]).filter((u: any) => u?.role === 'BUYER' || u?.role === 'BOTH').length,
        sellersCount: (totalUsers as any[]).filter((u: any) => u?.role === 'SELLER' || u?.role === 'BOTH').length,
        activeProjects: totalProjects,
        pendingModeration: pendingProjects,
      },
      topCategories: categoryStats,
    };
  }
}
