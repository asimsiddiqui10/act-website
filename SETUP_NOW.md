# Setup Steps - Next Actions Required

## ✅ Step 1: Dependencies Installed (Done!)
You've already run `npm install` - great!

## ⚠️ Step 2: Choose Database Option (Required!)

You need to set up PostgreSQL. Choose ONE option:

### Option A: Install Docker (Recommended - Easiest)

**Install Docker Desktop:**
- **macOS**: Download from https://www.docker.com/products/docker-desktop/ or `brew install --cask docker`
- **Windows**: Download from https://www.docker.com/products/docker-desktop/
- **Linux**: `sudo apt-get install docker.io` or follow https://docs.docker.com/engine/install/

**Then run PostgreSQL in Docker:**
```bash
docker run --name actcsp-postgres \
  -e POSTGRES_USER=actuser \
  -e POSTGRES_PASSWORD=password123 \
  -e POSTGRES_DB=actcsp \
  -p 5432:5432 \
  -d postgres:15
```

**Verify it's running:**
```bash
docker ps
```

### Option B: Install PostgreSQL Locally

**macOS:**
```bash
brew install postgresql@15
brew services start postgresql@15
createdb actcsp
```

**Windows:**
- Download from https://www.postgresql.org/download/windows/
- During installation, set password to `password123`
- Create database using pgAdmin or command line

**Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres createdb actcsp
```

## ✅ Step 3: Environment File Created (Done!)
The `.env` file has been created with your JWT secret.

**Important**: After setting up your database, verify the `DATABASE_URL` in `.env` matches your setup.

## 🚀 Step 4: Initialize Database (After PostgreSQL is Running)

Once PostgreSQL is running, run these commands:

```bash
# Generate Prisma Client
npm run db:generate

# Create tables in database
npm run db:push

# Seed with test data (users and products)
npm run db:seed
```

## 🎉 Step 5: Run the App

```bash
npm run dev
```

Then open http://localhost:3000 and login with:
- **Admin**: `admin@act.com` / `password123`
- **Customer**: `customer@example.com` / `password123`
- **Supplier**: `supplier@example.com` / `password123`

---

## Quick Command Reference

```bash
# Check if Docker is running
docker ps

# Check if PostgreSQL is running (if installed locally)
psql -l

# Start Docker container (if using Docker)
docker start actcsp-postgres

# View database in browser
npm run db:studio
```

## Need Help?

- **Docker issues**: Make sure Docker Desktop is running before using docker commands
- **PostgreSQL issues**: Check if the service is running: `brew services list` (macOS) or `sudo systemctl status postgresql` (Linux)
- **Connection errors**: Verify `DATABASE_URL` in `.env` matches your database setup

