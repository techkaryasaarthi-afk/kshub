import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting KS Hub Database Seeding...');

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.walletTransaction.deleteMany();
  await prisma.project.deleteMany();
  await prisma.category.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories
  console.log('📂 Creating categories...');
  const academicCat = await prisma.category.create({
    data: {
      name: 'Academic',
      slug: 'academic',
      description: 'Theses, college coursework, assignments, and curriculum resources',
      icon: 'BookOpen',
    },
  });

  const techCat = await prisma.category.create({
    data: {
      name: 'Tech & Coding',
      slug: 'tech-coding',
      description: 'Production-ready software, scripts, APIs, web and mobile apps',
      icon: 'Code2',
    },
  });

  const businessCat = await prisma.category.create({
    data: {
      name: 'Business',
      slug: 'business',
      description: 'Market research, pitch decks, financial models, and strategic plans',
      icon: 'Briefcase',
    },
  });

  const designCat = await prisma.category.create({
    data: {
      name: 'Design',
      slug: 'design',
      description: 'UI/UX kits, 3D assets, vector illustrations, and brand identity templates',
      icon: 'Palette',
    },
  });

  const researchCat = await prisma.category.create({
    data: {
      name: 'Research Papers',
      slug: 'research',
      description: 'Peer-reviewed style preprints, technical whitepapers, and scientific surveys',
      icon: 'FlaskConical',
    },
  });

  // Create Users
  console.log('👥 Creating users and creators...');
  const passwordHash = await bcrypt.hash('password123', 10);

  const creator1 = await prisma.user.create({
    data: {
      name: 'Dr. Rajesh Sharma',
      email: 'rajesh.sharma@research.ac.in',
      password: passwordHash,
      role: 'SELLER',
      headline: 'AI/ML Researcher & Associate Professor',
      bio: 'Published author in IEEE and Springer. Focused on Computer Vision and Deep Learning healthcare solutions.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      walletBalance: 14500.0,
    },
  });

  const creator2 = await prisma.user.create({
    data: {
      name: 'Priya Mehta',
      email: 'priya@techcreator.io',
      password: passwordHash,
      role: 'SELLER',
      headline: 'Senior Full-Stack Architect',
      bio: 'Building enterprise SaaS products, distributed systems, and modern Next.js templates.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
      walletBalance: 32400.0,
    },
  });

  const creator3 = await prisma.user.create({
    data: {
      name: 'Sneha Roy',
      email: 'sneha@designcraft.co',
      password: passwordHash,
      role: 'SELLER',
      headline: 'Principal Product Designer',
      bio: 'Crafting pixel-perfect design systems, accessible Figma components, and interaction models.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
      walletBalance: 21900.0,
    },
  });

  const demoBuyer = await prisma.user.create({
    data: {
      name: 'Anuj Patel',
      email: 'buyer@kshub.in',
      password: passwordHash,
      role: 'BUYER',
      headline: 'Software Engineer & Lifelong Learner',
      bio: 'Exploring digital resources and academic papers on Karya Saarthi.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      walletBalance: 5000.0,
    },
  });

  const demoCreator = await prisma.user.create({
    data: {
      name: 'Karya Creator',
      email: 'creator@kshub.in',
      password: passwordHash,
      role: 'SELLER',
      headline: 'Verified Creator on KS Hub',
      bio: 'Sharing high-quality tech templates and academic models with the world.',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
      walletBalance: 8750.0,
      panNumber: 'ABCDE1234F',
      upiId: 'creator@okaxis',
      bankAccountNumber: '918237465012',
      bankIfsc: 'UTIB0000123',
      bankAccountName: 'Karya Creator',
      kycStatus: 'VERIFIED',
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: 'KS Admin Manager',
      email: 'admin@kshub.in',
      password: passwordHash,
      role: 'ADMIN',
      headline: 'Karya Saarthi Platform Administrator',
      bio: 'Managing moderation queues, user compliance, escrow releases, and creator payouts.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      walletBalance: 150000.0,
      kycStatus: 'VERIFIED',
    },
  });

  // Create Projects
  console.log('📦 Creating marketplace projects...');
  const project1 = await prisma.project.create({
    data: {
      title: 'Machine Learning Thesis on Brain Tumor Segmentation with UNet-3D',
      slug: 'ml-thesis-brain-tumor-segmentation',
      shortDescription: 'Complete academic Master thesis containing full PyTorch pipeline, LaTeX source, and dataset documentation.',
      description: 'A comprehensive study on automatic 3D brain tumor MRI segmentation using advanced modified UNet architectures. Includes full reproducible Python code, Jupyter notebooks, high-resolution figures, and IEEE formatted LaTeX source code.',
      price: 1999.0,
      currency: 'INR',
      categoryId: academicCat.id,
      creatorId: creator1.id,
      tags: 'Machine Learning, PyTorch, Healthcare, Deep Learning, Thesis',
      fileType: 'ZIP',
      fileSize: '45 MB',
      isFeatured: true,
      isTrending: true,
      downloadsCount: 142,
      viewsCount: 1250,
      rating: 4.9,
      ratingCount: 38,
      status: 'PUBLISHED',
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: 'Next.js 16 Production SaaS Boilerplate with Stripe & Prisma ORM',
      slug: 'nextjs-saas-boilerplate-stripe-prisma',
      shortDescription: 'Turnkey full-stack SaaS kit featuring Next.js App Router, Tailwind CSS, TypeScript, and authentication.',
      description: 'Launch your digital marketplace or SaaS in hours. Features complete multi-tenant support, JWT & OAuth authentication, Stripe & Razorpay billing webhooks, dashboard layouts, and comprehensive TypeScript tests.',
      price: 2499.0,
      currency: 'INR',
      categoryId: techCat.id,
      creatorId: creator2.id,
      tags: 'Next.js, React, TypeScript, Tailwind, SaaS, Prisma',
      fileType: 'ZIP',
      fileSize: '18 MB',
      isFeatured: true,
      isTrending: true,
      downloadsCount: 389,
      viewsCount: 3410,
      rating: 5.0,
      ratingCount: 94,
      status: 'PUBLISHED',
    },
  });

  const project3 = await prisma.project.create({
    data: {
      title: 'FinTech Startup Strategic Business Plan & 5-Year Valuation Model',
      slug: 'fintech-strategic-business-plan-model',
      shortDescription: 'Complete investor-grade pitch deck, financial model Excel workbook, and regulatory compliance roadmap.',
      description: 'Designed by former McKinsey consultants, this package includes a 40-slide investor deck, interactive Excel dynamic financial model with DCF valuation, and go-to-market playbook tailored for digital financial services.',
      price: 1499.0,
      currency: 'INR',
      categoryId: businessCat.id,
      creatorId: creator2.id,
      tags: 'Business Plan, FinTech, Excel, Pitch Deck, Valuation',
      fileType: 'ZIP',
      fileSize: '12 MB',
      isFeatured: false,
      isTrending: true,
      downloadsCount: 210,
      viewsCount: 1820,
      rating: 4.8,
      ratingCount: 52,
      status: 'PUBLISHED',
    },
  });

  const project4 = await prisma.project.create({
    data: {
      title: 'Karya Saarthi Enterprise UI Kit & Design System for Figma',
      slug: 'karya-saarthi-enterprise-ui-kit',
      shortDescription: '1,200+ accessible components, dark/light modes, auto-layout 5.0, and design token architecture.',
      description: 'A world-class Figma design system built for scalable SaaS and marketplace products. Includes responsive typography, tokenized color systems, WCAG 2.1 AA compliant states, and 45+ ready-made application templates.',
      price: 1799.0,
      currency: 'INR',
      categoryId: designCat.id,
      creatorId: creator3.id,
      tags: 'Figma, UI Kit, Design System, SaaS, Mobile UI',
      fileType: 'FIG',
      fileSize: '65 MB',
      isFeatured: true,
      isTrending: false,
      downloadsCount: 178,
      viewsCount: 1950,
      rating: 4.9,
      ratingCount: 46,
      status: 'PUBLISHED',
    },
  });

  const project5 = await prisma.project.create({
    data: {
      title: 'Empirical Study on Decentralized Consensus Mechanisms under High Latency',
      slug: 'decentralized-consensus-high-latency-study',
      shortDescription: 'Scientific research paper complete with benchmarking harness, statistical analysis, and simulation results.',
      description: 'Analyzes Byzantine Fault Tolerant protocols across heterogeneous node distributions. Includes network simulation code written in Go, raw CSV data sets, and publication-ready LaTeX manuscripts.',
      price: 0.0,
      currency: 'INR',
      categoryId: researchCat.id,
      creatorId: creator1.id,
      tags: 'Blockchain, Distributed Systems, Research Paper, LaTeX, Open Access',
      fileType: 'PDF',
      fileSize: '8 MB',
      isFree: true,
      isFeatured: false,
      isTrending: true,
      downloadsCount: 520,
      viewsCount: 2890,
      rating: 4.7,
      ratingCount: 68,
      status: 'PUBLISHED',
    },
  });

  // Create Reviews
  console.log('⭐ Adding reviews...');
  await prisma.review.create({
    data: {
      rating: 5,
      comment: 'Exceptional quality. The UNet code executed flawlessly on my GPU cluster and saved weeks of thesis prep!',
      userId: demoBuyer.id,
      projectId: project1.id,
    },
  });

  await prisma.review.create({
    data: {
      rating: 5,
      comment: 'The cleanest Next.js 16 App Router boilerplate I have worked with. Clean architecture and fast setup.',
      userId: demoBuyer.id,
      projectId: project2.id,
    },
  });

  // Create an Order for the demo buyer
  console.log('💳 Creating order history...');
  await prisma.order.create({
    data: {
      orderNumber: 'KS-ORD-928174',
      userId: demoBuyer.id,
      totalAmount: 1999.0,
      currency: 'INR',
      status: 'COMPLETED',
      paymentMethod: 'RAZORPAY',
      paymentId: 'pay_Nsd72819Jklq',
      items: {
        create: [
          {
            projectId: project1.id,
            price: 1999.0,
          },
        ],
      },
    },
  });

  // Create Wishlist Item
  await prisma.wishlistItem.create({
    data: {
      userId: demoBuyer.id,
      projectId: project2.id,
    },
  });

  // Create Sample Project in Moderation Queue
  console.log('🛡️ Creating pending moderation project...');
  await prisma.project.create({
    data: {
      title: 'Flutter & Firebase Cross-Platform E-Commerce Mobile App Template',
      slug: 'flutter-firebase-ecommerce-app-template',
      shortDescription: 'Production-ready iOS & Android Flutter app with Razorpay gateway, push notifications, and admin dashboard.',
      description: 'Complete cross-platform mobile commerce repository. Includes clean architecture Bloc pattern, dark/light theme, Firebase Auth, automated inventory synchronization, and responsive tablet UI.',
      price: 1899.0,
      currency: 'INR',
      categoryId: techCat.id,
      creatorId: demoCreator.id,
      tags: 'Flutter, Dart, Mobile App, Firebase, E-Commerce',
      techStack: 'Flutter 3.x, Dart, Firebase Auth & Firestore, Bloc Pattern, Razorpay',
      githubRepoUrl: 'https://github.com/karyacreator/flutter-ks-store',
      licenseType: 'COMMERCIAL',
      fileType: 'ZIP',
      fileSize: '32 MB',
      status: 'PENDING_REVIEW', // Moderation Queue test item
    },
  });

  // Create Sample Escrow Order
  console.log('🔒 Creating sample escrow held order...');
  await prisma.order.create({
    data: {
      orderNumber: 'KS-ESCROW-2026-001',
      invoiceNumber: 'INV-2026-881240',
      userId: demoBuyer.id,
      totalAmount: 2499.0,
      currency: 'INR',
      status: 'ESCROW_HOLD',
      escrowStatus: 'HELD',
      platformFee: 249.9,
      sellerEarnings: 2249.1,
      paymentMethod: 'RAZORPAY',
      paymentId: 'pay_EscrowHold9921',
      items: {
        create: [
          {
            projectId: project2.id,
            price: 2499.0,
          },
        ],
      },
    },
  });

  // Create Sample Payout Request
  console.log('💳 Creating sample creator payout request...');
  await prisma.payoutRequest.create({
    data: {
      userId: creator1.id,
      amount: 5000.0,
      status: 'PENDING',
      payoutMethod: 'UPI',
      payoutDetails: 'rajesh.sharma@okhdfcbank',
      notes: 'Monthly withdrawal request for IEEE thesis sales earnings',
    },
  });

  // Create Newsletter Subscribers
  console.log('📧 Adding sample newsletter subscribers...');
  await prisma.newsletterSubscriber.createMany({
    data: [
      { email: 'subscriber1@example.com' },
      { email: 'creator.updates@example.com' },
      { email: 'researcher@stanford.edu' },
    ],
  });

  console.log('✅ KS Hub Database Seeding Completed Successfully!');
}

main()
  .catch(e => {
    console.error('❌ Error while seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

