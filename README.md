# Azytion GemTrade

**The World's Trusted Gateway for Certified Gemstones**

Azytion GemTrade is a global B2B/B2C gemstone marketplace built with Next.js 14 and MySQL. It connects premier gemstone dealers, artisanal miners, and master lapidaries with global collectors and jewelry houses.

🌐 **Live Site**: [azytiongemtrade.com](https://azytiongemtrade.com)

---

## Features

- 🪨 **Gemstone Marketplace** — Browse, filter, and inquire on certified gemstone lots (sapphires, rubies, emeralds, spinels, and more)
- 💎 **Seller Portal** — Submit gemstone listings with GIA/GRS/Gübelin cert integration
- 🛡️ **Admin Dashboard** — Manage products, categories, testimonials, gallery, brands, inquiries, and site settings
- 💱 **Multi-Currency Support** — USD, EUR, GBP, LKR with live conversion
- 🔍 **Advanced Filtering** — Filter by origin, treatment, carat weight, cut, clarity, certification lab
- 📱 **WhatsApp Integration** — Direct broker contact via WhatsApp
- 🗂️ **Wishlist & Compare** — Save and compare gemstone lots
- 🔐 **Secure Admin Auth** — JWT-based session system with Edge middleware protection
- 🏷️ **SEO Optimized** — Schema.org markup, sitemap, robots.txt, Open Graph

---

## Tech Stack

| Layer       | Technology                                |
|-------------|-------------------------------------------|
| Framework   | [Next.js 14](https://nextjs.org/) (App Router) |
| Styling     | [Tailwind CSS](https://tailwindcss.com/) v3 |
| Database    | MySQL / MariaDB via [mysql2](https://github.com/sidorares/node-mysql2) |
| Auth        | Custom HMAC-SHA256 JWT (Edge-compatible)  |
| Animations  | [Framer Motion](https://www.framer.com/motion/) |
| Forms       | [React Hook Form](https://react-hook-form.com/) + Zod |
| Icons       | [Lucide React](https://lucide.dev/)       |
| Fonts       | Google Fonts (Cinzel, Playfair Display, Inter) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8+ or MariaDB 10.6+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/azytion/gemtrade.git
cd gemtrade

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your database credentials and secrets

# 4. Set up the database
# Import the SQL schema (see /database folder)
# Or use /api/migrate endpoint after starting the server

# 5. Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable              | Description                          |
|-----------------------|--------------------------------------|
| `MYSQL_HOST`          | Database host                        |
| `MYSQL_PORT`          | Database port (default: 3306)        |
| `MYSQL_USER`          | Database username                    |
| `MYSQL_PASSWORD`      | Database password                    |
| `MYSQL_DATABASE`      | Database name (default: gemtrade)    |
| `NEXT_PUBLIC_BASE_URL`| Public site URL                      |
| `ADMIN_EMAIL`         | Admin login email                    |
| `ADMIN_PASSWORD`      | Admin login password                 |
| `JWT_SECRET`          | JWT signing secret (min 32 chars)    |

---

## Admin Panel

Access at `/admin/login`

- **Products** — Manage gemstone lots, images, features, pricing
- **Categories** — Gem type categories
- **Gallery** — Heritage and showcase images
- **Testimonials** — Client endorsements
- **Brands** — Partner certification labs and affiliates
- **Inquiries** — Customer contact requests
- **Settings** — Company info, contact details, SEO settings

---

## License

© 2026 Azytion GemTrade. All rights reserved.
