# Karya Saarthi (KS Hub) — Production Database & Server Deployment Guide

This guide details how to switch to any external database (PostgreSQL, Supabase, Neon, Railway, AWS RDS), configure real **Google OAuth**, and activate real **Razorpay Live Payments**.

---

## 1. Connecting to an External / Remote Database

### Step 1: Switch Prisma Schema to PostgreSQL
Run the switch command from the root folder:
```bash
npm run db:postgres --prefix backend
```
*(To switch back to local SQLite at any time, run `npm run db:sqlite --prefix backend`)*.

### Step 2: Set Your Database URL in `backend/.env`
Update `DATABASE_URL` in `backend/.env` with your remote database URI:
```env
# Neon / Supabase / Railway / RDS PostgreSQL Example:
DATABASE_URL="postgresql://user:password@ep-cool-db.us-east-2.aws.neon.tech/kshub?sslmode=require"
```

### Step 3: Push Schema & Seed Initial Production Data
Sync your tables and populate categories, verified creators, demo buyers, and initial listings:
```bash
npm run prisma:push --prefix backend
npm run prisma:seed --prefix backend
```

---

## 2. Real Google OAuth Integration

### Step 1: Obtain Google OAuth Client ID
1. Navigate to [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Create an **OAuth 2.0 Client ID** (Web Application).
3. Set Authorized JavaScript origins:
   - `http://localhost:3000` (and your production domain e.g., `https://kshub.in`)
4. Set Authorized redirect URIs:
   - `http://localhost:3000`

### Step 2: Configure Environment Variables
- In `backend/.env`:
  ```env
  GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
  ```
- In `frontend/.env.local`:
  ```env
  NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
  ```

Both `/login` and `/signup` automatically load the official Google Identity Services SDK (`https://accounts.google.com/gsi/client`) and verify the returned cryptographic ID token using `google-auth-library`.

---

## 3. Real Razorpay Payments Integration

### Step 1: Obtain API Keys
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/app/keys).
2. Generate your **Key ID** and **Key Secret** (use Test keys for staging or Live keys for production).

### Step 2: Configure Environment Variables
- In `backend/.env`:
  ```env
  RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
  RAZORPAY_KEY_SECRET=your_razorpay_secret_key
  ```
- In `frontend/.env.local`:
  ```env
  NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
  ```

### What Happens During Checkout:
1. Cart computes total amount in paise (`INR * 100`).
2. Order is created via Razorpay Orders API (`POST /api/orders/create-razorpay-order`).
3. Razorpay Checkout modal opens with UPI (GPay, PhonePe, Paytm), Cards, and NetBanking options.
4. On success, backend verifies the cryptographic HMAC-SHA256 signature against `RAZORPAY_KEY_SECRET` before locking the funds in escrow.
5. An official tax invoice (`/invoice/[orderId]`) is generated automatically.

---

## 4. Seeding Dummy Data on any Fresh Database
Whenever you connect to a new database server, run:
```bash
npm run prisma:seed --prefix backend
```
This populates:
- **5 Categories**: Academic, Tech & Coding, Business, Design, Research Papers.
- **Pre-Configured Users** (Password: `password123`):
  - Admin: `admin@kshub.in`
  - Creator: `creator@kshub.in`
  - Buyer: `buyer@kshub.in`
- **6 Full Project Listings**: Next.js 16 SaaS boilerplate, UNet-3D Brain Tumor ML thesis, Flutter e-commerce mobile app, Figma design system, FinTech business valuation model, and decentralized consensus research paper.
