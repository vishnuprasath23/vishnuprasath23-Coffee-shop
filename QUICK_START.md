# Quick Start Guide - Sweet Moments Bakery

## 🚀 Get Running in 5 Minutes

### Step 1: Setup Database (1 minute)

```bash
# Connect to MySQL
mysql -u root -p

# Paste password (default: root or blank)

# Run this SQL:
CREATE DATABASE IF NOT EXISTS bakery_db;
USE bakery_db;

-- Then copy and paste the entire content of: database/bakery_schema.sql
```

Or use command line directly:
```bash
mysql -u root -p < database/bakery_schema.sql
```

### Step 2: Start Backend (2 minutes)

```bash
cd backend
mvn spring-boot:run
```

Wait for: `Tomcat started on port(s): 8080`

### Step 3: Start Frontend (2 minutes)

Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Browser will open to: `http://localhost:5173`

---

## 🎉 Done!

Your bakery app is live! Here's what you can do:

### Test the App
1. **Browse Products** - Go to "Products" page
2. **Add to Cart** - Click "Add to Cart" on any product
3. **View Cart** - Click cart icon in navbar
4. **Register** - Click "Login" → "Sign Up"
5. **Checkout** - Add items and checkout

### Test the API

```bash
# Get all products
curl http://localhost:8080/api/products

# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

---

## 🆘 Common Issues

### MySQL Error
```bash
# Verify MySQL is running
mysql -u root -p -e "SELECT 1"
```

### Port 8080 in Use
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```

### npm Dependencies
```bash
cd frontend
rm -rf node_modules
npm install
```

---

## 📋 What's Included

✅ 6 sample dessert products  
✅ User authentication  
✅ Shopping cart  
✅ Responsive design  
✅ Beautiful UI  
✅ Full API documentation  

---

## 📖 Full Documentation

See [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) for:
- Detailed setup
- API endpoints
- Folder structure
- Configuration options
- Troubleshooting

---

**Now go enjoy building! 🍰**
