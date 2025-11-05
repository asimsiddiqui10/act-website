# ACT Portal - Supplier & Customer Portal

A comprehensive web application for American Completion Tools, Inc. (ACT) — a Texas-based oilfield equipment manufacturer. The portal serves both Customers and Suppliers with role-based dashboards.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **UI**: Shadcn/UI + TailwindCSS
- **Theme**: Light/Dark mode toggle
- **Database**: PostgreSQL (via Prisma)
- **Authentication**: JWT-based (Credentials)
- **File Storage**: Supabase Storage

## Features

### 🧍 Customer Dashboard
- Browse available tools by category (Downhole, Flowline, etc.)
- Create Orders / RFQs
- Track shipments with order status (Processing → Shipped → Delivered)
- Download invoices & test certificates
- Manage profile and billing info
- View estimated shipping times
- Get email + dashboard notifications for updates

### 🏭 Supplier Dashboard
- View assigned Purchase Orders
- Upload invoices / packing slips (PDFs)
- Update product availability
- Enter shipment data (carrier, tracking ID)
- Track payment status and PO history
- Message area for coordination with ACT logistics

### ⚙️ Admin Dashboard
- CRUD products and categories
- Approve or suspend supplier accounts
- View all customer orders
- Update order/shipment statuses
- Manage users and roles
- Analytics view (orders by region, product, supplier performance)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Supabase account (for file storage)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ACTcsp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your:
- `DATABASE_URL` (PostgreSQL connection string)
- `JWT_SECRET` (random secure string)
- Supabase credentials (for file uploads)

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ACTcsp/
├── app/
│   ├── api/              # API routes
│   ├── customer/         # Customer dashboard pages
│   ├── supplier/         # Supplier dashboard pages
│   ├── admin/            # Admin dashboard pages
│   ├── login/            # Login page
│   └── layout.tsx        # Root layout
├── components/
│   ├── ui/               # Shadcn/UI components
│   ├── customer/         # Customer-specific components
│   ├── supplier/         # Supplier-specific components
│   ├── admin/            # Admin-specific components
│   └── layout/           # Layout components
├── lib/
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # Authentication utilities
│   └── middleware.ts     # API middleware
└── prisma/
    └── schema.prisma     # Database schema
```

## Database Schema

The application uses Prisma with PostgreSQL. Key models include:

- **User**: Customers, Suppliers, and Admins
- **Product**: Product catalog with categories
- **Order**: Customer orders
- **PurchaseOrder**: Supplier purchase orders
- **Shipment**: Tracking information
- **Invoice**: Invoices and payment tracking
- **Notification**: User notifications
- **Message**: Communication between parties

## Authentication

The app uses JWT-based authentication with HTTP-only cookies for security. Users are assigned roles:
- `CUSTOMER`: Can browse products, create orders, track shipments
- `SUPPLIER`: Can view POs, upload documents, update shipments
- `ADMIN`: Full access to all features and CRUD operations

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database (Render/Supabase)
1. Set up PostgreSQL database on Render or Supabase
2. Update `DATABASE_URL` in environment variables
3. Run migrations: `npx prisma migrate deploy`

### File Storage (Supabase)
1. Create Supabase project
2. Set up storage bucket for documents
3. Add Supabase credentials to environment variables

## Development

- Run development server: `npm run dev`
- Generate Prisma client: `npx prisma generate`
- View database: `npx prisma studio`
- Run migrations: `npx prisma migrate dev`

## License

Copyright © American Completion Tools, Inc.

