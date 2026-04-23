# 🏛️ Smart Gram Panchayat Portal
### ग्रामपंचायत नवरगाव (पू) — Digital Village Governance Platform

> **Production-ready** full-stack portal for Gram Panchayat Nawargaon (Pu), Ta. Selu, Dist. Wardha, Maharashtra

---

## 📦 Project Structure

```
smart-gram-panchayat/
├── frontend/                  # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/        # Navbar, Footer, Layout, AdminLayout
│   │   ├── pages/             # All public, citizen, admin pages
│   │   ├── context/           # AuthContext, LangContext
│   │   └── utils/             # Axios API utility
│   └── package.json
├── backend/                   # Node.js + Express
│   ├── prisma/
│   │   └── schema.prisma      # PostgreSQL schema (11 tables)
│   ├── src/
│   │   ├── routes/            # All API routes
│   │   ├── middleware/        # JWT auth middleware
│   │   └── utils/seed.js      # Database seeder
│   └── package.json
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL v14+ (or Neon/Supabase free tier)
- npm or yarn

---

## 🗄️ Step 1: Database Setup (PostgreSQL)

### Option A — Local PostgreSQL
```bash
# Install PostgreSQL and create database
psql -U postgres
CREATE DATABASE gram_panchayat_db;
CREATE USER gp_user WITH PASSWORD 'strongpassword';
GRANT ALL PRIVILEGES ON DATABASE gram_panchayat_db TO gp_user;
\q
```

### Option B — Free Cloud (Recommended for quick start)
1. Go to [neon.tech](https://neon.tech) → Sign up free
2. Create project → copy the **connection string**
   - Format: `postgresql://user:pass@host/dbname?sslmode=require`

---

## 🔧 Step 2: Backend Setup

```bash
# Navigate to backend
cd smart-gram-panchayat/backend

# Install dependencies
npm install

# Copy env file
cp .env.example .env
```

### Edit `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/gram_panchayat_db"
JWT_SECRET="replace-with-a-very-long-random-secret-string-here"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

```bash
# Push schema to database (creates all tables)
npx prisma db push

# Seed with sample data (village info, staff, schemes, etc.)
node src/utils/seed.js

# Start backend development server
npm run dev
```

✅ Backend running at: `http://localhost:5000`
✅ Health check: `http://localhost:5000/api/health`

---

## 💻 Step 3: Frontend Setup

```bash
# Navigate to frontend
cd smart-gram-panchayat/frontend

# Install dependencies
npm install

# Copy env file
cp .env.example .env
# .env already has: VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

✅ Frontend running at: `http://localhost:5173`

---

## 🔑 Default Credentials

| Role    | Email                          | Password     |
|---------|-------------------------------|--------------|
| Admin   | admin@gpnawargaon.gov.in      | Admin@2024   |
| Staff   | staff@gpnawargaon.gov.in      | Staff@2024   |
| Citizen | citizen@example.com            | Citizen@2024 |

> ⚠️ **Change these passwords before production deployment!**

---

## 🏗️ Production Build

### Frontend Build
```bash
cd frontend
npm run build
# Output in: frontend/dist/
```

### Deploy Frontend → Vercel
1. Push project to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.railway.app/api`
5. Deploy!

### Deploy Backend → Railway
1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Select `backend` folder
3. Add environment variables from `.env`
4. Railway auto-detects Node.js and deploys

### Deploy Backend → Render
1. Go to [render.com](https://render.com) → New Web Service
2. Connect GitHub → select backend folder
3. Build command: `npm install && npx prisma db push`
4. Start command: `npm start`
5. Add all environment variables

---

## 📊 Database Schema

### Tables
| Table                | Description                     |
|---------------------|---------------------------------|
| `users`             | All users (Admin/Staff/Citizen) |
| `village_info`      | Village statistics & info       |
| `staff`             | GP staff members                |
| `complaints`        | Citizen complaints              |
| `complaint_updates` | Complaint status history        |
| `certificate_requests` | Certificate applications     |
| `notices`           | Public notices & announcements  |
| `gallery_images`    | Village photo gallery           |
| `schemes`           | Government schemes info         |
| `tax_records`       | Property tax records            |
| `audit_logs`        | Admin action audit trail        |

### Useful Prisma Commands
```bash
# View database in browser
npx prisma studio

# Create new migration
npx prisma migrate dev --name migration_name

# Reset & reseed database
npx prisma db push --force-reset
node src/utils/seed.js
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint            | Description       |
|--------|--------------------|--------------------|
| POST   | /api/auth/register | Register new user  |
| POST   | /api/auth/login    | Login              |
| GET    | /api/auth/profile  | Get profile        |

### Public
| Method | Endpoint                          | Description           |
|--------|----------------------------------|-----------------------|
| GET    | /api/village                     | Village info          |
| GET    | /api/notices                     | Active notices        |
| GET    | /api/staff                       | Staff directory       |
| GET    | /api/schemes                     | Government schemes    |
| GET    | /api/gallery                     | Gallery images        |
| GET    | /api/complaints/track/:id        | Track complaint       |
| GET    | /api/certificates/track/:id      | Track certificate     |
| GET    | /api/tax/check/:propertyNo       | Check tax dues        |

### Citizen (requires login)
| Method | Endpoint                  | Description              |
|--------|--------------------------|--------------------------|
| GET    | /api/complaints/my       | My complaints            |
| POST   | /api/complaints          | Submit complaint         |
| GET    | /api/certificates/my     | My certificate requests  |
| POST   | /api/certificates        | Apply for certificate    |

### Admin (requires Admin/Staff role)
| Method | Endpoint                          | Description        |
|--------|----------------------------------|--------------------|
| GET    | /api/admin/dashboard             | Dashboard stats    |
| GET    | /api/complaints                  | All complaints     |
| PATCH  | /api/complaints/:id/status       | Update complaint   |
| GET    | /api/certificates                | All certificates   |
| PATCH  | /api/certificates/:id/status     | Update certificate |
| POST   | /api/notices                     | Create notice      |
| DELETE | /api/notices/:id                 | Archive notice     |
| GET    | /api/admin/users                 | All users          |
| PATCH  | /api/admin/users/:id/role        | Change user role   |
| GET    | /api/tax                         | All tax records    |
| PATCH  | /api/tax/:id/pay                 | Mark tax paid      |

---

## 🛡️ Security Features

- **JWT Authentication** with 7-day expiry
- **bcrypt** password hashing (12 rounds)
- **Helmet** HTTP security headers
- **Rate Limiting** (100 req/15 min per IP)
- **CORS** configured for specific origin
- **Input validation** via express-validator
- **Role-based access control** (Admin/Staff/Citizen)
- **Environment variable** separation

---

## 🌍 Multi-Language Support

The portal supports 3 languages with instant switching:
- **मराठी** (Marathi) — Default
- **English**
- **हिंदी** (Hindi)

Language switcher in navbar top bar.

---

## 📱 Responsive Design

Fully responsive for:
- 📱 Mobile (320px+)
- 📲 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Wide screens (1280px+)

---

## 🐛 Common Errors & Fixes

### `DATABASE_URL` connection error
```bash
# Check PostgreSQL is running
sudo service postgresql start

# Verify connection string format
postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
```

### `prisma db push` fails
```bash
# Check DATABASE_URL in .env is correct
# For Neon: add ?sslmode=require at end of URL
DATABASE_URL="postgresql://...?sslmode=require"
```

### Port already in use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
# Or change PORT in .env
```

### Frontend not connecting to backend
```bash
# Check VITE_API_URL in frontend/.env
VITE_API_URL=http://localhost:5000/api
# Make sure backend is running first
```

### JWT expired / Unauthorized
- Log out and log in again
- Check JWT_SECRET is set in backend .env

---

## 📞 Village Contact (Real Data)

- **Village:** ग्रामपंचायत नवरगाव (पू)
- **Taluka:** सेलू | **District:** वर्धा | **State:** Maharashtra
- **Email:** gpnawargaon822@gmail.com
- **Phone:** 9665753999
- **Office Hours:** 9:45 AM – 6:15 PM

---

## 🚀 Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, Vite, Tailwind CSS        |
| UI Library  | Framer Motion, Recharts, React Icons|
| Backend     | Node.js, Express.js                 |
| Database    | PostgreSQL + Prisma ORM             |
| Auth        | JWT + bcrypt                        |
| Security    | Helmet, express-rate-limit, CORS    |
| Language    | Marathi / English / Hindi           |

---

*Built for Smart Village Initiative — Digital India 🇮🇳*
