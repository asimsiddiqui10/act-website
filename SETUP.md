# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your database URL and JWT secret.

3. **Set up database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Create initial admin user:**
   You can create users via Prisma Studio:
   ```bash
   npx prisma studio
   ```
   Or use the seed script (create one if needed).

5. **Run development server:**
   ```bash
   npm run dev
   ```

## Creating Test Users

You'll need to create users in the database. Here's a sample SQL to create test users:

```sql
-- Note: Passwords are hashed with bcrypt. Use this Node.js script to generate:
-- node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('password123', 10).then(console.log)"

-- Admin user (password: admin123)
INSERT INTO "User" (id, email, password, name, role, "isActive", "createdAt", "updatedAt")
VALUES ('admin1', 'admin@act.com', '$2a$10$...', 'Admin User', 'ADMIN', true, NOW(), NOW());

-- Customer user (password: customer123)
INSERT INTO "User" (id, email, password, name, role, "isActive", "createdAt", "updatedAt")
VALUES ('customer1', 'customer@example.com', '$2a$10$...', 'Customer User', 'CUSTOMER', true, NOW(), NOW());

-- Supplier user (password: supplier123)
INSERT INTO "User" (id, email, password, name, role, "isActive", "createdAt", "updatedAt")
VALUES ('supplier1', 'supplier@example.com', '$2a$10$10$...', 'Supplier User', 'SUPPLIER', true, NOW(), NOW());
```

Or create a seed script in `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@act.com' },
    update: {},
    create: {
      email: 'admin@act.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: hashedPassword,
      name: 'Customer User',
      role: 'CUSTOMER',
      company: 'Test Company',
    },
  });

  const supplier = await prisma.user.upsert({
    where: { email: 'supplier@example.com' },
    update: {},
    create: {
      email: 'supplier@example.com',
      password: hashedPassword,
      name: 'Supplier User',
      role: 'SUPPLIER',
      company: 'Test Supplier Inc.',
    },
  });

  console.log({ admin, customer, supplier });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Then add to `package.json`:
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"commonjs\"} prisma/seed.ts"
  }
}
```

And run: `npx prisma db seed`

## Next Steps

- Set up Supabase for file storage (invoices, certificates)
- Configure email service for notifications
- Add more API endpoints as needed
- Customize styling and branding

