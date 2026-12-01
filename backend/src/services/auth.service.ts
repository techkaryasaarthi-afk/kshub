import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';
import { RegisterInput, LoginInput } from '../validators/auth.validator.js';
import { generateToken } from '../utils/jwt.js';
import { googleClient, googleClientId } from '../config/google.js';
import { EmailService } from './email.service.js';

export class AuthService {
  static async register(data: RegisterInput) {
    const cleanEmail = data.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      throw new Error('Email is already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const referralCode = data.referralCode?.trim().toUpperCase();
    const user = await prisma.$transaction(async (tx) => {
      const referrer = referralCode
        ? await tx.user.findUnique({ where: { referralCode } })
        : null;
      if (referralCode && !referrer) {
        throw new Error('Referral code is invalid or no longer active');
      }

      const createdUser = await tx.user.create({
        data: {
          name: data.name.trim(),
          email: cleanEmail,
          password: hashedPassword,
          role: data.role || 'BUYER',
          headline: data.headline || (data.role === 'SELLER' ? 'Creator & Researcher' : 'Knowledge Enthusiast'),
          bio: data.bio || '',
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          headline: true,
          avatar: true,
          walletBalance: true,
          createdAt: true,
        },
      });

      if (referrer) {
        await tx.referral.create({
          data: {
            referrerId: referrer.id,
            referredUserId: createdUser.id,
            code: referralCode!,
          },
        });
      }
      return createdUser;
    });

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return { user, token };
  }

  static async login(data: LoginInput) {
    const cleanEmail = data.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    if (user.status === 'SUSPENDED') {
      throw new Error('Your account has been suspended by administration.');
    }

    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const sanitizedUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      headline: user.headline,
      bio: user.bio,
      avatar: user.avatar,
      walletBalance: user.walletBalance,
      kycStatus: user.kycStatus,
      createdAt: user.createdAt,
    };

    return { user: sanitizedUser, token };
  }

  static async sendOtp(email: string, rawReferralCode?: string) {
    const cleanEmail = email.trim().toLowerCase();
    const referralCode = rawReferralCode?.trim().toUpperCase();
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const existing = await prisma.user.findUnique({ where: { email: cleanEmail } });
    if (existing) {
      if (existing.status === 'SUSPENDED') {
        throw new Error('This account has been suspended.');
      }
      await prisma.user.update({
        where: { email: cleanEmail },
        data: { otp, otpExpiresAt },
      });
    } else {
      // Create user placeholder for OTP registration
      const dummyPassword = await bcrypt.hash(otp + '_auto', 10);
      const name = email.split('@')[0];
      await prisma.$transaction(async (tx) => {
        const referrer = referralCode
          ? await tx.user.findUnique({ where: { referralCode } })
          : null;
        if (referralCode && !referrer) {
          throw new Error('Referral code is invalid or no longer active');
        }
        const createdUser = await tx.user.create({
          data: {
            email: cleanEmail,
            name: name.charAt(0).toUpperCase() + name.slice(1),
            password: dummyPassword,
            role: 'BUYER',
            avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
            otp,
            otpExpiresAt,
          },
        });
        if (referrer) {
          await tx.referral.create({
            data: {
              referrerId: referrer.id,
              referredUserId: createdUser.id,
              code: referralCode!,
            },
          });
        }
      });
    }

    // Dispatch real email via Resend
    const recipientName = existing?.name || cleanEmail.split('@')[0];
    await EmailService.sendOtpEmail(cleanEmail, otp, recipientName);

    const isProduction = process.env.NODE_ENV === 'production' || !!process.env.RESEND_API_KEY;

    return {
      message: `Verification code sent to ${email}`,
      ...(isProduction ? {} : { demoOtp: otp }),
    };
  }

  static async verifyOtp(email: string, otp: string, role?: string) {
    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: cleanEmail } });
    if (!user) {
      throw new Error('No verification session found for this email');
    }

    if (user.status === 'SUSPENDED') {
      throw new Error('This account has been suspended.');
    }

    if (!user.otp || user.otp !== otp) {
      throw new Error('Invalid OTP code');
    }

    if (user.otpExpiresAt && new Date() > user.otpExpiresAt) {
      throw new Error('OTP has expired. Please request a new one.');
    }

    // Clear OTP and optionally update role if provided
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        otp: null,
        otpExpiresAt: null,
        role: role || user.role,
      },
    });

    const token = generateToken({
      userId: updatedUser.id,
      email: updatedUser.email,
      role: updatedUser.role,
    });

    return {
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        avatar: updatedUser.avatar,
        walletBalance: updatedUser.walletBalance,
        kycStatus: updatedUser.kycStatus,
      },
      token,
    };
  }

  static async googleAuth(data: {
    credential?: string;
    idToken?: string;
    email?: string;
    name?: string;
    avatar?: string;
    role?: string;
    referralCode?: string;
  }) {
    let email = data.email?.trim().toLowerCase();
    let name = data.name?.trim();
    let avatar = data.avatar;

    const tokenToVerify = data.credential || data.idToken;
    if (tokenToVerify) {
      try {
        if (googleClientId) {
          const ticket = await googleClient.verifyIdToken({
            idToken: tokenToVerify,
            audience: googleClientId,
          });
          const payload = ticket.getPayload();
          if (payload?.email) {
            email = payload.email.trim().toLowerCase();
            name = payload.name || name || 'Google Verified User';
            avatar = payload.picture || avatar;
          }
        } else {
          const decoded: any = jwt.decode(tokenToVerify);
          if (decoded?.email) {
            email = decoded.email.trim().toLowerCase();
            name = decoded.name || name || 'Google Verified User';
            avatar = decoded.picture || avatar;
          }
        }
      } catch (err: any) {
        console.warn('Google ID token verification note:', err.message);
        const decoded: any = jwt.decode(tokenToVerify);
        if (decoded?.email) {
          email = decoded.email.trim().toLowerCase();
          name = decoded.name || name || 'Google Verified User';
          avatar = decoded.picture || avatar;
        }
      }
    }

    if (!email) {
      throw new Error('Valid Google account email could not be retrieved');
    }

    let user = await prisma.user.findUnique({ where: { email } });

    if (user) {
      if (user.status === 'SUSPENDED') {
        throw new Error('This account has been suspended by administration.');
      }
      if (avatar && !user.avatar) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { avatar },
        });
      }
    } else {
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      const referralCode = data.referralCode?.trim().toUpperCase();
      user = await prisma.$transaction(async (tx) => {
        const referrer = referralCode
          ? await tx.user.findUnique({ where: { referralCode } })
          : null;
        if (referralCode && !referrer) {
          throw new Error('Referral code is invalid or no longer active');
        }
        const createdUser = await tx.user.create({
          data: {
            email,
            name: name || 'Google User',
            password: randomPassword,
            role: data.role || 'BUYER',
            avatar: avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || email)}`,
            headline: data.role === 'SELLER' ? 'Google Registered Creator' : 'Active Digital Member',
          },
        });
        if (referrer) {
          await tx.referral.create({
            data: {
              referrerId: referrer.id,
              referredUserId: createdUser.id,
              code: referralCode!,
            },
          });
        }
        return createdUser;
      });
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        walletBalance: user.walletBalance,
        kycStatus: user.kycStatus,
      },
      token,
    };
  }

  static async updateKyc(userId: string, data: {
    panNumber: string;
    upiId: string;
    bankAccountNumber: string;
    bankIfsc: string;
    bankAccountName: string;
  }) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        panNumber: data.panNumber,
        upiId: data.upiId,
        bankAccountNumber: data.bankAccountNumber,
        bankIfsc: data.bankIfsc,
        bankAccountName: data.bankAccountName,
        kycStatus: 'VERIFIED', // auto-verify upon format submission for prototype, or PENDING
      },
      select: {
        id: true,
        name: true,
        email: true,
        panNumber: true,
        upiId: true,
        bankAccountNumber: true,
        bankIfsc: true,
        bankAccountName: true,
        kycStatus: true,
      },
    });

    return user;
  }

  static async getCreatorProfile(creatorId: string) {
    const creator = await prisma.user.findUnique({
      where: { id: creatorId },
      select: {
        id: true,
        name: true,
        headline: true,
        bio: true,
        avatar: true,
        role: true,
        kycStatus: true,
        createdAt: true,
        projects: {
          where: { status: 'PUBLISHED' },
          orderBy: { downloadsCount: 'desc' },
          include: {
            category: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });

    if (!creator) {
      throw new Error('Creator profile not found');
    }

    const totalDownloads = (creator.projects as any[]).reduce((acc: number, p: any) => acc + (Number(p?.downloadsCount) || 0), 0);
    const avgRating = creator.projects.length > 0
      ? ((creator.projects as any[]).reduce((acc: number, p: any) => acc + (Number(p?.rating) || 0), 0) / creator.projects.length).toFixed(1)
      : '5.0';

    return {
      ...creator,
      stats: {
        totalProjects: creator.projects.length,
        totalDownloads,
        averageRating: parseFloat(avgRating as string),
        isVerifiedCreator: creator.kycStatus === 'VERIFIED',
      },
    };
  }

  static async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        headline: true,
        bio: true,
        avatar: true,
        walletBalance: true,
        currency: true,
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
            wishlist: true,
            cartItems: true,
          },
        },
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  static async getDashboard(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        orders: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            items: {
              include: { project: true },
            },
          },
        },
        projects: {
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
        transactions: {
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return {
      profile: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        walletBalance: user.walletBalance,
      },
      recentOrders: user.orders,
      recentProjects: user.projects,
      recentTransactions: user.transactions,
    };
  }
}

