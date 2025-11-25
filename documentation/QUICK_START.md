# Pathfinder – Quick Start Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+ (for backend)
- npm or yarn

---

## Frontend (Layer 1) - Quick Start

### Setup

```bash
cd pathfinder-ui
npm install
```

### Running

```bash
npm run dev
```

Visit: **http://localhost:3000**

### Features
- ✅ Dark/Light theme toggle
- ✅ 6 use case cards with data sources and tools
- ✅ Expandable search bar (h-20, max-w-5xl)
- ✅ Sidebar with conversation history
- ✅ Responsive grid layout

---

## Backend (Layer 3) - Quick Start

### Setup

```bash
cd pathfinder-api

# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Setup PostgreSQL database
# Mac with Homebrew:
brew install postgresql
brew services start postgresql

# Create database:
createdb pathfinder

# 4. Update .env with your database URL
# DATABASE_URL="postgresql://your_user:your_password@localhost:5432/pathfinder"
```

### Prisma Setup (When Database is Ready)

```bash
# Generate Prisma client
npm run build

# Create migrations (after schema is finalized)
npx prisma migrate dev --name init

# Seed database with sample data (optional)
npx prisma db seed
```

### Running

```bash
npm run dev
```

Server: **http://localhost:4000**

API Health Check:
```bash
curl http://localhost:4000/api/health
```

---

## Environment Variables

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

### Backend (.env)

```env
# Server
PORT=4000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/pathfinder

# JWT (from AWS Lambda Authorizer)
JWT_SECRET=test-secret-key
JWT_ISSUER=https://sso-provider.com
JWT_AUDIENCE=pathfinder-api

# Orchestrator (Layer 4)
ORCHESTRATOR_URL=http://localhost:8000
ORCHESTRATOR_API_KEY=test-api-key

# CORS
ALLOWED_ORIGINS=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

---

## Testing the Full Flow

### 1. Start Frontend
```bash
cd pathfinder-ui
npm run dev
```

### 2. Start Backend
```bash
cd pathfinder-api
npm run dev
```

### 3. Test API Health
```bash
curl http://localhost:4000/api/health
# Response: {"success":true,"status":"ok"}
```

### 4. Test With Mock Token

```bash
# Create a test token (for development only)
# In production, this comes from AWS Lambda Authorizer

MOCK_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ0ZXN0LXVzZXIiLCJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJuYW1lIjoiVGVzdCBVc2VyIiwiYnJhbmQiOiJWRiIsInJlZ2lvbiI6IlVTIiwicm9sZSI6InVzZXIiLCJpYXQiOjE2MzI1NDMyMDAsImV4cCI6OTk5OTk5OTk5OSwiaXNzIjoiaHR0cHM6Ly9zc28tcHJvdmlkZXIuY29tIiwiYXVkIjoicGF0aGZpbmRlci1hcGkifQ.test"

# Test endpoint
curl -X GET http://localhost:4000/api/use-cases \
  -H "Authorization: Bearer $MOCK_TOKEN"
```

---

## Project Structure

```
📂 Projects/
├── 📁 pathfinder-ui/
│   ├── app/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
│
├── 📁 pathfinder-api/
│   ├── src/
│   ├── prisma/
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── README.md
│
└── 📄 ARCHITECTURE_SUMMARY.md
```

---

## Common Issues & Solutions

### Frontend Issues

**Issue:** "Cannot find module '@/components'"
- **Solution:** Check `tsconfig.json` has `"@/*": ["./src/*"]`

**Issue:** Theme not persisting
- **Solution:** Check browser localStorage is enabled

**Issue:** API calls failing with 401
- **Solution:** Backend not running or JWT_SECRET mismatch

### Backend Issues

**Issue:** "Cannot connect to database"
- **Solution:**
  - Verify PostgreSQL is running: `brew services list`
  - Check DATABASE_URL in .env
  - Create database: `createdb pathfinder`

**Issue:** "EADDRINUSE: address already in use :::4000"
- **Solution:** Port 4000 is in use. Change PORT in .env or kill process:
  ```bash
  lsof -ti:4000 | xargs kill -9
  ```

**Issue:** "Prisma Client not generated"
- **Solution:** Run `npm run build` to generate client

---

## Next Steps

### For Frontend Development
1. ✅ Component structure is ready
2. ✅ Services and hooks are in place
3. 📝 Add real API calls to `useChatContext`
4. 📝 Implement real-time message streaming
5. 📝 Add error handling and loading states

### For Backend Development
1. ✅ Express server structure is ready
2. ✅ Prisma schema is defined
3. 📝 Set up PostgreSQL database
4. 📝 Run Prisma migrations
5. 📝 Test API endpoints with Postman
6. 📝 Connect to Layer 4 (Orchestrator)

### For AWS Deployment
1. 📝 Set up AWS Lambda for Layer 2 (Authorizer)
2. 📝 Deploy Layer 3 API to AWS Lambda
3. 📝 Configure API Gateway routes
4. 📝 Set up WAF rules
5. 📝 Deploy Layer 1 to Vercel

---

## Useful Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Linting
npm run typecheck    # Type checking
```

### Backend
```bash
npm run dev          # Start dev server
npm run build        # Compile TypeScript
npm run typecheck    # Type checking
npm run lint         # Linting
npx prisma studio   # Prisma data explorer
```

---

## Documentation

- 📖 **Architecture:** `/pathfinder-ui/../ARCHITECTURE_SUMMARY.md`
- 📖 **Frontend:** `/pathfinder-ui/`
- 📖 **Backend:** `/pathfinder-api/README.md`

---

## Support

For detailed documentation, see:
- `ARCHITECTURE_SUMMARY.md` - Complete 4-layer architecture
- `pathfinder-api/README.md` - Backend API documentation
- Individual component comments in source code

---

**Created:** November 21, 2025
**Status:** Ready for development ✅
