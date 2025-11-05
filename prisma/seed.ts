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
    prisma.product.upsert({
      where: { sku: 'TD-001' },
      update: {},
      create: {
        name: 'Tubular Drilling Component',
        description: 'High-grade tubular drilling component',
        category: 'TUBULAR_DRILLING',
        sku: 'TD-001',
        price: 2200.00,
        stock: 30,
        unit: 'unit',
      },
    }),
    prisma.product.upsert({
      where: { sku: 'CT-001' },
      update: {},
      create: {
        name: 'Coiled Tubing - Premium',
        description: 'Premium coiled tubing for advanced operations',
        category: 'COILED_TUBING',
        sku: 'CT-001',
        price: 4500.00,
        stock: 15,
        unit: 'unit',
      },
    }),
    prisma.product.upsert({
      where: { sku: 'WL-001' },
      update: {},
      create: {
        name: 'Wireline Equipment',
        description: 'Professional wireline equipment package',
        category: 'WIRELINE',
        sku: 'WL-001',
        price: 5800.00,
        stock: 10,
        unit: 'package',
      },
    }),
    prisma.product.upsert({
      where: { sku: 'FR-001' },
      update: {},
      create: {
        name: 'Fracturing System',
        description: 'Complete fracturing system setup',
        category: 'FRACTURING',
        sku: 'FR-001',
        price: 12500.00,
        stock: 5,
        unit: 'system',
      },
    }),
    prisma.product.upsert({
      where: { sku: 'CM-001' },
      update: {},
      create: {
        name: 'Cementing Equipment',
        description: 'Industrial-grade cementing equipment',
        category: 'CEMENTING',
        sku: 'CM-001',
        price: 8900.00,
        stock: 8,
        unit: 'unit',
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

