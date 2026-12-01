# Karya Saarthi (KS Hub) – Full-Stack Digital Marketplace

> **"Your Digital Knowledge Companion"** — A global marketplace to discover, purchase, sell, and share digital projects, academic work, research papers, software, designs, and resources.

---

## 🏛️ Architecture & Project Structure

The project strictly follows the enterprise monorepo architecture:

```
ks-hub/
│
├── frontend/                     # Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
│   ├── src/
│   │   ├── app/                  # Layout, globals.css, homepage with live database queries
│   │   ├── components/layout/    # Premium Header, Footer, SearchBar, CategoryDropdown, Profile, etc.
│   │   ├── lib/                  # Universal API client with JWT bearer authentication
│   │   ├── services/             # Frontend API service layer (Search, Newsletter, Categories)
│   │   └── types/                # TypeScript interfaces
│   ├── public/                   # Static assets & brand icons
│   ├── package.json
│   ├── README.md
│   └── .env.local
│
├── backend/                      # Node.js + Express + TypeScript + Prisma ORM
│   ├── src/
│   │   ├── config/               # Prisma client singleton and database configuration
│   │   ├── controllers/          # Auth, Project, Category, Order, Cart, Wishlist, Newsletter, Referral
│   │   ├── routes/               # Express REST API routes with validation
│   │   ├── services/             # Business logic layer with Prisma queries
│   │   ├── middlewares/          # JWT auth guard, role check, global error handler
│   │   ├── validators/           # Zod schema validators
│   │   └── utils/                # JWT helpers, response formatters
│   ├── prisma/
│   │   ├── schema.prisma         # Relational database schema with 10 models
│   │   ├── dev.db                # SQLite database (zero-configuration, instant setup)
│   │   └── seed.ts               # Database seeder with categories, verified creators, projects
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── README.md                     # Monorepo documentation
└── package.json                  # Root npm workspace configuration
```

---

## 🎨 Official Brand Identity

| Color | Hex | Usage |
|---|---|---|
| **Navy Blue** | `#0B2545` | Header, footer, primary dark surfaces, headings |
| **Teal Green** | `#0E9E83` | Primary action buttons, interactive highlights, icons |
| **Amber Gold** | `#D9A62E` | CTAs, ratings, badges, "Become a Seller" highlight |
| **White** | `#FFFFFF` | Clean background surfaces and readable text |

---

## 💾 Database Schema (Prisma ORM)

The relational database is configured with **Prisma ORM** supporting **SQLite** (default zero-config file `dev.db`) and **PostgreSQL**:

1. **`User`**: Authentication, roles (`BUYER`, `SELLER`, `ADMIN`), wallet balance, avatar, bio, unique referral code.
2. **`Category`**: 5 core categories (`Academic`, `Tech & Coding`, `Business`, `Design`, `Research Papers`).
3. **`Project`**: Marketplace items with prices, download counts, views, ratings, tags, status.
4. **`Order` & `OrderItem`**: Purchase records, order numbers, transaction tracking.
5. **`WishlistItem`**: User wishlist tracking.
6. **`CartItem`**: User shopping cart state.
7. **`Review`**: Ratings (1-5 stars) and user feedback on purchased projects.
8. **`NewsletterSubscriber`**: Subscribers captured from the footer newsletter form.
9. **`WalletTransaction`**: Creator earnings, escrow, and wallet credits/debits.
10. **`Referral`**: Referral attribution, first-purchase discount reservation, and qualifying-order status.
11. **`ReferralWalletCredit`** and **`ReferralWalletRedemption`**: Expiring referral credits and FIFO checkout allocations.

---

## 📡 Backend REST API Endpoints

Base URL: `http://localhost:5000/api`

### 1. Health & Discovery
- `GET /api/health` — API service health status.
- `GET /api/categories` — Get all categories with project counts.
- `GET /api/categories/:slug` — Get category details and associated projects.

### 2. Marketplace & Projects
- `GET /api/projects` — Filtered & paginated project search (`?search=`, `?category=`, `?sort=`, `?isFree=`).
- `GET /api/projects/trending` — Top-downloaded resources on KS Hub.
- `GET /api/projects/featured` — Curated featured resources.
- `GET /api/projects/search-suggestions?q=` — Real-time live suggestions for the global search bar.
- `GET /api/projects/:slug` — Project details with creator bio and reviews.
- `POST /api/projects` *(Auth required)* — Publish a new project resource.

### 3. Authentication & Profile
- `POST /api/auth/register` — Register a new buyer or creator.
- `POST /api/auth/login` — Login and receive JWT access token.
- `GET /api/auth/me` *(Auth required)* — Fetch current user profile and stats.
- `GET /api/auth/dashboard` *(Auth required)* — User dashboard with orders and wallet transactions.
- `POST /api/auth/register` accepts an optional `referralCode` for new-account attribution.

### 4. Orders, Cart & Wishlist
- `POST /api/orders/checkout` *(Auth required)* — Process checkout and credit creator wallets.
- `GET /api/orders` *(Auth required)* — User order history.
- `GET /api/orders/purchases` *(Auth required)* — User downloaded projects.
- `GET /api/cart` *(Auth required)* — User shopping cart.
- `POST /api/cart/add` *(Auth required)* — Add item to cart.
- `DELETE /api/cart/remove/:projectId` *(Auth required)* — Remove item from cart.
- `POST /api/wishlist/toggle` *(Auth required)* — Toggle wishlist bookmark.
- `POST /api/orders/create-razorpay-order` *(Auth required)* — Applies an eligible first-purchase referral discount and reserves unexpired wallet credits in FIFO order.
- `GET /api/referrals/me` *(Auth required)* — Personal referral link, referral activity, and persisted wallet-credit ledger.

### 5. Newsletter
- `POST /api/newsletter/subscribe` — Validates and stores email in the database.

---

## 🚀 Running the Project

### Prerequisites
- Node.js `v18+` or `v20+` or `v24+`
- npm `v9+` or `v11+`

### 1. Run Everything from Root
```bash
# Start backend server (Port 5000)
npm run dev:backend

# In a second terminal, start frontend (Port 3000)
npm run dev:frontend
```

### 2. Database Management
```bash
# Push schema changes to SQLite dev.db
npm run db:push

# Re-seed the database with realistic sample projects and users
npm run seed
```

---

## 🧪 Test Accounts (Pre-Seeded)

| Account Type | Email | Password | Role |
|---|---|---|---|
| **Demo Buyer** | `buyer@kshub.in` | `password123` | BUYER |
| **Demo Creator** | `creator@kshub.in` | `password123` | SELLER |
| **Dr. Rajesh Sharma** | `rajesh.sharma@research.ac.in` | `password123` | SELLER |
| **Priya Mehta** | `priya@techcreator.io` | `password123` | SELLER |
