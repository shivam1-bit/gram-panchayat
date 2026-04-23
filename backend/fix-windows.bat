@echo off
echo === Fixing Prisma for Node.js v22 on Windows ===

echo.
echo [1/5] Removing old node_modules...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f package-lock.json

echo [2/5] Clearing npm cache...
npm cache clean --force

echo [3/5] Installing packages...
npm install

echo [4/5] Generating Prisma client...
npx prisma generate

echo [5/5] Pushing database schema...
npx prisma db push

echo.
echo === Done! Now run: ===
echo   node src/utils/seed.js
echo   npm run dev
pause
