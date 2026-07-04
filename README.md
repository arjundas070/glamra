# Glamra Jewellery

A premium stainless steel jewellery catalogue website with WhatsApp ordering and a secure admin dashboard.

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, React Query
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** JWT + bcrypt
- **Images:** Cloudinary

## Project Structure

```
├── client/          # React frontend (Vite)
├── server/          # Express API backend
└── README.md
```

## Prerequisites

- Node.js 18+
- Free [Supabase](https://supabase.com) account (PostgreSQL database)

## Setup

### 1. Database

Copy the environment file and install dependencies:

```bash
cd server
cp .env.example .env
npm install
```

The default setup uses **Supabase PostgreSQL** (free). Create a project at [supabase.com](https://supabase.com), then copy the **Connection string (URI)** from **Project Settings → Database**. Use the **Transaction pooler** URL (port `6543`).

```bash
cd server
cp .env.example .env
# Paste your Supabase DATABASE_URL into .env
npm install
```

```bash
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

The API runs at `http://localhost:5000`.

**Default admin credentials** (from seed):
- Email: `admin@glamra.com`
- Password: `admin123`

### 3. Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The website runs at `http://localhost:9005`.

### 4. Cloudinary (Optional)

For image uploads in the admin panel, add your Cloudinary credentials to `server/.env`:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Without Cloudinary, you can paste image URLs directly in the admin forms.

## Features

### Public Website
- Home page with hero, collections, featured products, testimonials
- About page with brand story and quality promise
- Collections browsing with search, filter, and sort
- Product detail pages with reviews and WhatsApp ordering
- Contact page with WhatsApp redirect form
- All business info dynamically loaded from admin settings

### Admin Dashboard (`/admin/login`)
- JWT-protected admin authentication
- Dashboard with stats and recent products
- Product management (CRUD with image upload)
- Collection management (CRUD with cover images)
- Review management (add, edit, approve, delete)
- Website settings (business info, branding, SEO)

### WhatsApp Integration
All WhatsApp buttons use the number configured in Admin Settings. Product pages send a pre-filled order message.

## Deployment (100% free)

| Service | Host | Free tier |
|---------|------|-----------|
| Website | [Vercel](https://vercel.com) | Yes |
| API | [Render](https://render.com) | Yes (sleeps when idle) |
| PostgreSQL | [Supabase](https://supabase.com) | Yes (500 MB) |

PostgreSQL runs on **Supabase** (not on the Render server). Your API connects via `DATABASE_URL`.

### Step 1 — Supabase (free database)

1. Go to [supabase.com](https://supabase.com) → **New project**
2. **Project Settings → Database → Connection string → URI**
3. Copy the **Transaction pooler** string (port `6543`)
4. Replace `[YOUR-PASSWORD]` with your database password
5. Ensure the URL ends with `?sslmode=require`

### Step 2 — Push code to GitHub

```bash
git init
git add .
git commit -m "Prepare Glamra for deployment"
git remote add origin https://github.com/YOUR_USERNAME/glamra.git
git push -u origin main
```

### Step 3 — Deploy API on Render (free)

1. [render.com](https://render.com) → **New → Web Service** → connect GitHub repo
2. **Root Directory:** `server`
3. **Build Command:** `npm install && npm run deploy:db && npm run build`
4. **Start Command:** `npm start`
5. **Environment variables:**

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Your Supabase connection string |
| `JWT_SECRET` | Long random string (e.g. `openssl rand -hex 32`) |
| `CLIENT_URL` | Your Vercel URL (set after Step 4), e.g. `https://glamra.vercel.app` |

6. Deploy → copy your API URL, e.g. `https://glamra-api.onrender.com`

> **Note:** Render free tier sleeps after ~15 min idle. First visit may take 30–60 seconds to wake up.

### Step 4 — Deploy website on Vercel (free)

1. [vercel.com](https://vercel.com) → **New Project** → import GitHub repo
2. **Root Directory:** `client`
3. **Environment variable:**

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://glamra-api.onrender.com/api` |

4. Deploy → copy your site URL, e.g. `https://glamra.vercel.app`

### Step 5 — Link them together

1. In **Render**, update `CLIENT_URL` to your Vercel URL
2. Redeploy Render (needed for CORS)
3. Open `https://your-site.vercel.app/admin/login`
4. Log in with seed credentials and update WhatsApp number in Settings

### Optional — Cloudinary (free image uploads)

Add to Render environment variables:

```
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Without Cloudinary, paste image URLs in the admin panel.

Set environment variables on your hosting platform matching the `.env.example` files.

## Scripts

| Command | Location | Description |
|---------|----------|-------------|
| `npm run dev` | client/server | Start development server |
| `npm run build` | client/server | Production build |
| `npm run db:push` | server | Push schema to database |
| `npm run db:seed` | server | Seed initial data |
| `npm run db:studio` | server | Open Prisma Studio |
