# Fix script for Node.js v22 + Prisma compatibility on Windows
# Run this from: D:\smart-gram-panchayat\backend\

Write-Host "=== Fixing Prisma for Node.js v22 on Windows ===" -ForegroundColor Cyan

# Step 1: Remove old broken node_modules and prisma client
Write-Host "`n[1/5] Removing old node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path "package-lock.json") { Remove-Item -Force "package-lock.json" }

# Step 2: Clean npm cache
Write-Host "[2/5] Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force

# Step 3: Fresh install with latest packages
Write-Host "[3/5] Installing packages (this may take a minute)..." -ForegroundColor Yellow
npm install

# Step 4: Explicitly regenerate Prisma client
Write-Host "[4/5] Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate

# Step 5: Push schema to database
Write-Host "[5/5] Pushing schema to PostgreSQL..." -ForegroundColor Yellow
npx prisma db push

Write-Host "`n=== Done! Now run: ===" -ForegroundColor Green
Write-Host "  node src/utils/seed.js   (load sample data)" -ForegroundColor White
Write-Host "  npm run dev              (start backend)" -ForegroundColor White
