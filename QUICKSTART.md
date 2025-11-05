# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Prerequisites Check
- ✅ Node.js 18+ installed
- ✅ PostgreSQL installed (or use Docker)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up PostgreSQL Database

**Using Docker (Recommended):**
```bash
docker run --name actcsp-postgres \
  -e POSTGRES_USER=actuser \
  -e POSTGRES_PASSWORD=password123 \
  -e POSTGRES_DB=actcsp \
  -p 5432:5432 \
  -d postgres:15
```

**Or use local PostgreSQL:**
```bash
createdb actcsp
```

### Step 3: Create `.env` File

Create a `.env` file in the root with:
```env
DATABASE_URL="postgresql://actuser:password123@localhost:5432/actcsp?schema=public"
JWT_SECRET="change-this-to-a-random-secret-key"
```

### Step 4: Initialize Database

```bash
# Generate Prisma Client
npm run db:generate

# Create database tables
npm run db:push

# Seed with test data (creates users and products)
npm run db:seed
```

### Step 5: Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Step 6: Login

Use any of these test accounts (all passwords: `password123`):
- Admin: `admin@act.com`
- Customer: `customer@example.com`
- Supplier: `supplier@example.com`

## 📚 Useful Commands

```bash
# Start development server
npm run dev

# View database in browser
npm run db:studio

# Regenerate Prisma client (after schema changes)
npm run db:generate

# Update database schema
npm run db:push

# Seed database with test data
npm run db:seed
```

## 🐛 Troubleshooting

**"Prisma Client not initialized"**
```bash
npm run db:generate
```

**"Database connection failed"**
- Check PostgreSQL is running
- Verify `DATABASE_URL` in `.env` is correct
- Try: `psql -h localhost -U actuser -d actcsp` to test connection

**"Module not found"**
```bash
npm install
```

For detailed setup instructions, see [LOCAL_SETUP.md](./LOCAL_SETUP.md)

