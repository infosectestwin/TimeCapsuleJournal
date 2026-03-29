# Time Capsule Journal

A secure, modern web application for writing journal entries to your future self. Create "time capsules" that remain locked and unreadable until their chosen unlock date.

## 🚀 Live Demo & Hosting
The project is optimized for deployment on:
- **Frontend/Hosting:** [Vercel](https://vercel.com) (Free)
- **Database:** [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com) (PostgreSQL)

## 🛠️ Technical Stack

### **Frontend**
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (Modern, Responsive, Mobile-First)
- **Icons:** Custom SVG & Tailwind Icons
- **Theme:** Dark/Light mode with CSS Variable Support (`next-themes` style)
- **State:** React Server Components (RSC) & Client Hooks

### **Backend & Database**
- **ORM:** Prisma (PostgreSQL adapter)
- **Database:** PostgreSQL (with Row-Level Security readiness)
- **Authentication:** NextAuth.js (Google Provider)
- **Validation:** Zod (Type-safe input validation)

### **Security**
- **CSP:** Strict Content Security Policy via Next.js Middleware
- **Auth:** Database-stored sessions with OAuth 2.0
- **Headers:** X-Frame-Options (DENY), Referrer-Policy, and HSTS enabled

## 🏗️ Architecture

- **RSC Pattern:** The dashboard and capsule lists are rendered as React Server Components to minimize client-side JavaScript and improve performance.
- **Database Strategy:** Uses Prisma to handle relations between `User`, `Account`, `Session`, and `CapsuleEntry`.
- **API Routes:** Lightweight Next.js API handlers for POST operations and dynamic data fetching.
- **Middleware:** A central security layer that enforces CSP and other protection headers before any request reaches the application.

## 📦 Getting Started

### 1. Prerequisites
- Node.js 18+
- A PostgreSQL database (Local or Cloud like Neon/Supabase)
- A Google Cloud Project (for OAuth)

### 2. Environment Variables
Create a `.env` file in the root:
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="your-32-char-secret"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
```

### 3. Installation & Database Setup
```bash
npm install
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Run Development Server
```bash
npm run dev
```

## 🔐 Deployment Instructions

1.  **Repo:** Push your code to GitHub.
2.  **Vercel:** Import your GitHub repo into Vercel.
3.  **Environment:** Add all `.env` variables in Vercel settings.
4.  **Google Console:**
    - Add your Vercel URL (e.g., `https://your-app.vercel.app`) to **Authorized JavaScript origins**.
    - Add `https://your-app.vercel.app/api/auth/callback/google` to **Authorized redirect URIs**.
