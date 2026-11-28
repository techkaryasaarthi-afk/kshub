# KS Hub – Karya Saarthi Frontend

> **Your Digital Knowledge Companion** — A global digital marketplace for academic projects, research papers, software, designs, and digital resources.

## Stack

| Technology | Version |
|---|---|
| Next.js (App Router) | 16.4.6 |
| React | 19.3.0 |
| TypeScript | 5.x |
| Tailwind CSS | 4.3.3 (Turbopack) |
| lucide-react | 1.72.0 |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Production build
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind v4 @theme brand colors
│   ├── layout.tsx         # Root layout — Header + Footer integrated
│   └── page.tsx           # Homepage placeholder
└── components/
    └── layout/
        ├── Header.tsx           # Sticky top nav — full featured
        ├── Footer.tsx           # 5-column footer
        ├── SearchBar.tsx        # Animated search bar
        ├── CategoryDropdown.tsx # 5-category dropdown
        ├── ProfileDropdown.tsx  # Auth-aware user menu
        ├── LanguageSelector.tsx # EN/HI/ES/FR/DE picker
        ├── CurrencySelector.tsx # INR/USD/EUR/GBP picker
        └── NewsletterForm.tsx   # Email subscription form
```

## Brand Colors

| Token | Hex | Usage |
|---|---|---|
| Navy Blue | `#0B2545` | Header, footer backgrounds |
| Teal Green | `#0E9E83` | Buttons, icons, hover states |
| Amber Gold | `#D9A62E` | CTAs, badges, accents |
| White | `#FFFFFF` | Text, surfaces |

## Features Implemented

### Header
- Fixed/sticky with scroll shadow effect
- Logo with KS badge + KaryaSaarthi text
- Search bar with rotating placeholders and teal focus ring
- Categories dropdown (5 categories with icons + descriptions)
- Nav: Explore, How It Works, Become a Seller
- Language selector (EN, Hindi, Spanish, French, German)
- Currency selector (INR, USD, EUR, GBP)
- Wishlist (Heart), Cart (ShoppingBag), Notifications (Bell) icons
- Post a Project CTA button
- Auth-aware Profile dropdown (Login/Signup or full user menu)
- Fully responsive hamburger mobile menu

### Footer
- Newsletter subscription with email validation
- 5 columns: Company Info, Marketplace, For Buyers, For Creators, Legal & Trust
- Contact details with icons (address, email, phone)
- "Trusted Globally" trust badge
- Language + Currency selectors in footer variant
- Payment providers: Razorpay, Stripe, Visa, Mastercard, PayPal, Apple Pay
- Social icons: LinkedIn, Instagram, YouTube, X/Twitter
- Copyright © 2026 Karyanex Private Limited

## Backend Integration Points

| Feature | File | What to do |
|---|---|---|
| Search | `SearchBar.tsx` | Replace comment with `fetch('/api/search?q=' + query)` |
| Newsletter | `NewsletterForm.tsx` | Replace setTimeout with real `POST /api/newsletter` |
| Auth state | `ProfileDropdown.tsx` | Replace `isLoggedIn = false` with your auth context hook |
| Cart count | `Header.tsx` | Add badge number to ShoppingBag icon |
| Notifications | `Header.tsx` | Connect Bell badge count to notifications API |
| Social links | `Footer.tsx` | Replace `href="#"` with real social profile URLs |
| Contact info | `Footer.tsx` | Replace placeholder address/phone/email |

## Environment Variables

Create `.env.local` in this directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
