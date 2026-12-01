import { randomBytes } from 'crypto';
import { prisma } from '../config/db.js';

const REFERRAL_REWARD = 500;
const REFERRAL_CREDIT_VALIDITY_DAYS = 365;

export class ReferralService {
  static async getMySummary(userId: string) {
    let user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, referralCode: true },
    });
    if (!user) throw new Error('User not found');

    for (let attempt = 0; !user.referralCode && attempt < 5; attempt += 1) {
      const referralCode = `KSHUB${randomBytes(6).toString('hex').toUpperCase()}`;
      try {
        await prisma.user.updateMany({
          where: { id: userId, referralCode: null },
          data: { referralCode },
        });
      } catch (error) {
        if (!(error && typeof error === 'object' && 'code' in error && error.code === 'P2002')) {
          throw error;
        }
      }
      user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, referralCode: true },
      });
      if (!user) throw new Error('User not found');
    }

    if (!user.referralCode) {
      throw new Error('Unable to allocate a unique referral code');
    }

    const [referrals, credits, referredBy] = await Promise.all([
      prisma.referral.findMany({
        where: { referrerId: userId },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          status: true,
          createdAt: true,
          rewardedAt: true,
          referredUser: { select: { name: true } },
          credit: { select: { amount: true, expiresAt: true } },
        },
      }),
      prisma.referralWalletCredit.findMany({
        where: { userId },
        include: {
          referral: { select: { referredUser: { select: { name: true } } } },
          redemptions: { select: { amount: true, status: true } },
        },
        orderBy: [{ expiresAt: 'asc' }, { createdAt: 'asc' }],
      }),
      prisma.referral.findUnique({
        where: { referredUserId: userId },
        select: { code: true, status: true, qualifyingOrderId: true },
      }),
    ]);

    const now = new Date();
    const ledger = credits.map((credit) => {
      const redeemed = credit.redemptions
        .filter((redemption) => redemption.status === 'REDEEMED')
        .reduce((sum, redemption) => sum + redemption.amount, 0);
      const reserved = credit.redemptions
        .filter((redemption) => redemption.status === 'RESERVED')
        .reduce((sum, redemption) => sum + redemption.amount, 0);
      const remaining = Math.max(0, credit.amount - redeemed - reserved);
      const expired = credit.expiresAt <= now;

      return {
        id: credit.id,
        amount: credit.amount,
        remainingAmount: remaining,
        redeemedAmount: redeemed,
        reservedAmount: reserved,
        createdAt: credit.createdAt,
        expiresAt: credit.expiresAt,
        isExpired: expired,
        daysUntilExpiry: Math.ceil((credit.expiresAt.getTime() - now.getTime()) / 86_400_000),
        referredUserName: credit.referral.referredUser.name,
      };
    });

    const totalEarned = credits.reduce((sum, credit) => sum + credit.amount, 0);
    const redeemed = ledger.reduce((sum, credit) => sum + credit.redeemedAmount, 0);
    const reserved = ledger.reduce((sum, credit) => sum + credit.reservedAmount, 0);
    const availableBalance = ledger
      .filter((credit) => !credit.isExpired)
      .reduce((sum, credit) => sum + credit.remainingAmount, 0);
    const expiredBalance = ledger
      .filter((credit) => credit.isExpired)
      .reduce((sum, credit) => sum + credit.remainingAmount, 0);

    return {
      referralCode: user.referralCode,
      rewardAmount: REFERRAL_REWARD,
      discountAmount: 200,
      creditValidityDays: REFERRAL_CREDIT_VALIDITY_DAYS,
      stats: {
        referralCount: referrals.length,
        successfulReferrals: referrals.filter((referral) => referral.status === 'REWARDED').length,
        availableBalance,
        totalEarned,
        redeemed,
        expired: expiredBalance,
        reserved,
      },
      referrals: referrals.map((referral) => ({
        id: referral.id,
        name: referral.referredUser.name,
        status: referral.status,
        createdAt: referral.createdAt,
        rewardedAt: referral.rewardedAt,
        credit: referral.credit,
      })),
      credits: ledger,
      referredBy: referredBy
        ? {
            code: referredBy.code,
            status: referredBy.status,
            discountUsed: Boolean(referredBy.qualifyingOrderId),
          }
        : null,
    };
  }
}
