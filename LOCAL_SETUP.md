# Local Development Setup Guide

This guide will walk you through setting up the ACT Portal on your local machine.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL installed and running
- npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up PostgreSQL Database

#### Option A: Using PostgreSQL locally

1. **Install PostgreSQL** (if not already installed):
   - **macOS**: `brew install postgresql@15` then `brew services start postgresql@15`
   - **Windows**: Download from https://www.postgresql.org/download/windows/
   - **Linux**: `sudo apt-get install postgresql postgresql-contrib`

2. **Create a database**:
   ```bash
   # Connect to PostgreSQL
   psql postgres
   
   # Create database and user
   CREATE DATABASE actcsp;
   CREATE USER actuser WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE actcsp TO actuser;
   \q
   ```

#### Option B: Using Docker (Easier!)

```bash
# Run PostgreSQL in Docker
docker run --name actcsp-postgres \
  -e POSTGRES_USER=actuser \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=actcsp \
  -p 5432:5432 \
  -d postgres:15

# Check if it's running
docker ps
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Or create `.env` manually with these contents:

```env
# Database Connection
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE
DATABASE_URL="postgresql://actuser:your_password@localhost:5432/actcsp?schema=public"

# JWT Secret (generate a random string - very important for security!)
JWT_SECRET="your-super-secret-jwt-key-change-this-to-something-random"

# Supabase Storage (optional - for file uploads, can be configured later)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

**Important**: Replace `your_password` with your actual PostgreSQL password, and change `JWT_SECRET` to a random secure string (you can generate one with: `openssl rand -base64 32`)

### 4. Set Up Prisma (Database ORM)

#### Understanding Prisma

Prisma is an ORM (Object-Relational Mapping) tool that:
- Generates a type-safe database client
- Manages database schema via `schema.prisma`
- Provides migrations and database tools

#### Steps to set up Prisma:

1. **Generate Prisma Client** (creates TypeScript types from your schema):
   ```bash
   npx prisma generate
   ```
   This reads `prisma/schema.prisma` and generates `@prisma/client` with all your models.

2. **Push schema to database** (creates tables in PostgreSQL):
   ```bash
   npx prisma db push
   ```
   This creates all the tables defined in your schema.

3. **Verify the database**:
   ```bash
   npx prisma studio
   ```
   This opens a web UI at `http://localhost:5555` where you can view/edit your database tables.

### 5. Create Initial Users (Seed Data)

You need to create at least one user to log in. Create a seed script:

**Create `prisma/seed.ts`:**

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash password for all users (password: password123)
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@act.com' },
    update: {},
    create: {
      email: 'admin@act.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
      company: 'ACT Inc.',
    },
  });
  console.log('✅ Created admin user:', admin.email);

  // Create Customer User
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: hashedPassword,
      name: 'John Customer',
      role: 'CUSTOMER',
      company: 'Acme Oilfield Services',
      phone: '555-0100',
      address: '123 Main St',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
      country: 'USA',
    },
  });
  console.log('✅ Created customer user:', customer.email);

  // Create Supplier User
  const supplier = await prisma.user.upsert({
    where: { email: 'supplier@example.com' },
    update: {},
    create: {
      email: 'supplier@example.com',
      password: hashedPassword,
      name: 'Jane Supplier',
      role: 'SUPPLIER',
      company: 'Equipment Suppliers LLC',
      phone: '555-0200',
      address: '456 Industrial Blvd',
      city: 'Dallas',
      state: 'TX',
      zipCode: '75201',
      country: 'USA',
    },
  });
  console.log('✅ Created supplier user:', supplier.email);

  // Create sample products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { sku: 'DH-001' },
      update: {},
      create: {
        name: 'Downhole Tool - Standard',
        description: 'Standard downhole tool for drilling operations',
        category: 'DOWNHOLE',
        sku: 'DH-001',
        price: 1250.00,
        stock: 50,
        unit: 'unit',
      },
    }),
    prisma.product.upsert({
      where: { sku: 'FL-001' },
      update: {},
      create: {
        name: 'Flowline Equipment - Basic',
        description: 'Basic flowline equipment set',
        category: 'FLOWLINE',
        sku: 'FL-001',
        price: 3500.00,
        stock: 25,
        unit: 'set',
      },
    }),
  ]);

  console.log('✅ Created products:', products.length);
  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

**Update `package.json`** to add the seed script:

```json
{
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

**Install tsx** (TypeScript executor):
```bash
npm install -D tsx
```

**Run the seed:**
```bash
npx prisma db seed
```

### 6. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 7. Log In

Use one of these test accounts:

- **Admin**: `admin@act.com` / `password123`
- **Customer**: `customer@example.com` / `password123`
- **Supplier**: `supplier@example.com` / `password123`

## Common Prisma Commands

```bash
# Generate Prisma Client (run after schema changes)
npx prisma generate

# Push schema changes to database (creates/updates tables)
npx prisma db push

# Create a migration (for production)
npx prisma migrate dev --name your_migration_name

# View database in browser
npx prisma studio

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

## Troubleshooting

### Database Connection Issues

1. **Check PostgreSQL is running:**
   ```bash
   # macOS/Linux
   pg_isready
   
   # Or check Docker container
   docker ps | grep postgres
   ```

2. **Test connection:**
   ```bash
   psql -h localhost -U actuser -d actcsp
   ```

3. **Check your DATABASE_URL** in `.env` matches your setup

### Prisma Client Not Found

If you see `@prisma/client did not initialize yet`:
```bash
npx prisma generate
```

### Migration Issues

If `prisma db push` fails:
- Check database exists
- Check user has proper permissions
- Try: `npx prisma db push --force-reset` (⚠️ deletes all data)

## Next Steps

Once running locally:
1. Explore the different dashboards (Customer, Supplier, Admin)
2. Create products via Admin dashboard
3. Test order creation as a Customer
4. Test PO assignment as Admin/Supplier

## Environment Variables Explained

- **DATABASE_URL**: PostgreSQL connection string
  - Format: `postgresql://user:password@host:port/database`
  - Example: `postgresql://actuser:mypass@localhost:5432/actcsp`

- **JWT_SECRET**: Secret key for signing JWT tokens
  - Must be a long random string
  - Keep it secret!

- **Supabase vars**: Optional, only needed for file uploads (invoices, certificates)

