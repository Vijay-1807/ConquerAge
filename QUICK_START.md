# 🚀 Quick Start Guide

Get your backend up and running in 5 minutes!

## Step 1: Install PostgreSQL (if not installed)

### Windows:

**Recommended Version: PostgreSQL 16.11, 17.7, or 18.1** (all are stable and supported)

**Note:** PostgreSQL 15.15 and 14.20 are also supported but older. For new installations, we recommend PostgreSQL 16+ or 17+.

1. **Download PostgreSQL:**
   - Go to: https://www.postgresql.org/download/windows/
   - Click "Download the installer" (EnterpriseDB installer)
   - Choose **PostgreSQL 18.1**, **17.7**, or **16.11** (all are stable and recommended)
   - Download the **Windows x86-64** installer
   - **Note:** Windows x86-32 is not supported for PostgreSQL 11+ versions

2. **Run the Installer:**
   - Run the downloaded `.exe` file
   - Click "Next" through the setup wizard
   - **Important:** Choose installation directory (default is fine, e.g., `C:\Program Files\PostgreSQL\18` for version 18)
   - **Select Components:** Keep all checked (PostgreSQL Server, pgAdmin 4, Command Line Tools)
   - **Data Directory:** Use default (e.g., `C:\Program Files\PostgreSQL\18\data`)

3. **Set Master Password:**
   - **CRITICAL:** You'll see a dialog asking for a password for the database superuser (`postgres`)
   - Enter a strong password (you'll need to type it twice to confirm)
   - **IMPORTANT:** Write this password down or save it securely - you'll need it for:
     - Database connections in your `.env.local` file
     - Running database scripts
     - Accessing pgAdmin 4
   - **Port:** Keep default `5432` (unless you have a conflict)
   - Click "Next" to continue

4. **Complete Installation:**
   - Finish the installation
   - PostgreSQL service will start automatically
   - pgAdmin 4 will open (optional - you can close it)

5. **Verify Installation:**
   - Open PowerShell or Command Prompt
   - Test connection: `psql -U postgres`
   - Enter your password when prompted
   - You should see: `postgres=#`
   - Type `\q` to exit

**Note:** If `psql` command is not found, add PostgreSQL to your PATH:
- Add `C:\Program Files\PostgreSQL\[VERSION]\bin` to your system PATH environment variable
  - Replace `[VERSION]` with your installed version (e.g., `18`, `17`, or `16`)
- Or use pgAdmin 4 GUI instead

### Or use a Cloud Database (Easier):
- **Supabase** (Free tier): https://supabase.com
- **Neon** (Free tier): https://neon.tech
- **Railway** (Free tier): https://railway.app

Just copy the connection string they provide!

---

## Step 2: Configure Environment Variables

1. **Open `.env.local`** (already created for you)

2. **Update DATABASE_URL:**
   ```env
   # For local PostgreSQL:
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/conquerage_db
   
   # For cloud database (Supabase/Neon):
   DATABASE_URL=postgresql://user:password@host:port/database
   ```

3. **Generate a secure auth secret:**
   ```bash
   # Windows PowerShell:
   [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
   
   # Or use: https://generate-secret.vercel.app/32
   ```
   Add to `.env.local`:
   ```env
   BETTER_AUTH_SECRET=your_generated_secret_here
   ```

4. **Optional (can add later):**
   - Stripe keys (for payments)
   - Brevo SMTP (for emails)
   - Cloudinary (for images)

---

## Step 3: Create Database

### Option A: Using Script (Easier)
```bash
node scripts/setup-database.js
```

### Option B: Manual (PostgreSQL)
```bash
# Open PostgreSQL command line
psql -U postgres

# Create database
CREATE DATABASE conquerage_db;

# Exit
\q
```

### Option C: Cloud Database
- Just use the connection string they provide
- Database is already created for you!

---

## Step 4: Run Database Migrations

```bash
npm run db:push
```

This creates all tables in your database.

---

## Step 5: Start Development Server

```bash
npm run dev
```

Server will start at: http://localhost:3000

---

## Step 6: Test API Endpoints

In a new terminal:
```bash
node scripts/test-api.js
```

Or test manually:
```bash
# Test products API
curl http://localhost:3000/api/products

# Test registration
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123456","name":"Test User"}'
```

---

## Step 7: Create Admin User

```bash
node scripts/create-admin.js
```

Follow the prompts to create your admin account.

---

## ✅ You're Done!

Your backend is now fully functional! 🎉

### Test It:
- Visit: http://localhost:3000/api/products
- Should see: `{"success":true,"data":{"products":[],"pagination":{...}}}`

### Next Steps:
1. Add products via admin API
2. Test cart functionality
3. Test order creation
4. Set up Stripe for payments
5. Configure email service

---

## 🆘 Troubleshooting

### "Cannot connect to database"
- **Check PostgreSQL service is running:**
  - Open Services (Win + R → `services.msc`)
  - Find "postgresql-x64-[VERSION]" (e.g., "postgresql-x64-18", "postgresql-x64-17", or "postgresql-x64-16")
  - Right-click → Start (if stopped)
- **Verify DATABASE_URL in `.env.local`**
  - Format: `postgresql://postgres:your_password@localhost:5432/conquerage_db`
  - Make sure password matches what you set during installation
- **Test connection:**
  ```bash
  psql -U postgres -d postgres
  # Enter your password
  ```
- **Firewall blocking?** Allow PostgreSQL through Windows Firewall
- **Port 5432 in use?** Check with: `netstat -an | findstr 5432`

### "Module not found"
- Run: `npm install`

### "Port 3000 already in use"
- Change port: `npm run dev -- -p 3001`
- Or kill process using port 3000

### "Migration failed"
- Make sure database exists
- Check DATABASE_URL is correct
- Try: `npm run db:push` again

---

## 📚 Need Help?

- Check `SETUP.md` for detailed instructions
- Check `BACKEND_IMPLEMENTATION_SUMMARY.md` for API documentation
- All API routes are in `src/app/api/`

