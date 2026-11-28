import { prisma } from '../config/db.js';

export class NewsletterService {
  static async subscribe(email: string) {
    const normalizedEmail = email.toLowerCase().trim();

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      if (!existing.isActive) {
        await prisma.newsletterSubscriber.update({
          where: { id: existing.id },
          data: { isActive: true },
        });
      }
      return { message: 'You are already subscribed to KS Hub updates.' };
    }

    await prisma.newsletterSubscriber.create({
      data: { email: normalizedEmail },
    });

    return { message: 'Successfully subscribed to KS Hub updates!' };
  }
}

