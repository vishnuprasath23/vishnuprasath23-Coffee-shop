# Deployment & Verification Checklist

## Pre-Deployment Checklist

### Database
- [ ] MySQL is installed and running
- [ ] Database `bakery_db` created successfully
- [ ] All 3 tables created (products, users, orders)
- [ ] Sample products inserted (6 items)
- [ ] Can connect: `mysql -u root -p`

### Backend
- [ ] Java 17+ installed: `java -version`
- [ ] Maven 3.8+ installed: `mvn -version`
- [ ] application.properties configured with correct DB credentials
- [ ] All Maven dependencies downloaded: `mvn clean install`
- [ ] No compilation errors: `mvn compile`
- [ ] Backend starts without errors: `mvn spring-boot:run`

### Frontend
- [ ] Node.js 16+ installed: `node -v`
- [ ] npm 8+ installed: `npm -v`
- [ ] All dependencies installed: `npm install`
- [ ] No build warnings: `npm run build`
- [ ] Dev server starts: `npm run dev`

---

## Post-Setup Verification

### Backend Verification

#### 1. Server Startup
```bash
cd backend
mvn spring-boot:run
```

Expected output:
```
Started BakeryApplication in X.XXX seconds (JVM running for X.XXX)
Tomcat started on port(s): 8080 (http)
```

✅ **Success Indicators:**
- No ERROR logs
- Port 8080 open
- Database connection successful

#### 2. API Endpoints Test

```bash
# Test 1: Get Products
curl http://localhost:8080/api/products

# Expected: JSON array with 6 products
# Status: 200 OK
✅ PASS / ❌ FAIL

# Test 2: Register User
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'

# Expected: JSON with token and user data
# Status: 201 Created
✅ PASS / ❌ FAIL

# Test 3: Login User
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Expected: JSON with token and user data
# Status: 200 OK
✅ PASS / ❌ FAIL
```

#### 3. Database Verification

```bash
# Connect to MySQL
mysql -u root -p

# Check database
USE bakery_db;

# Verify tables
SHOW TABLES;
# Expected output:
# products
# users
# orders

# Check products count
SELECT COUNT(*) FROM products;
# Expected: 6

# Check sample product
SELECT * FROM products LIMIT 1;
# Expected: Chocolate Cake, 29.99, etc.
```

✅ **Success:** All queries return expected results  
❌ **Failure:** Missing tables or data

---

### Frontend Verification

#### 1. Dev Server Startup
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.0.8 ready in X ms

➜  Local:   http://localhost:5173/
```

✅ **Success Indicators:**
- No error messages
- Port 5173 open
- Browser opens to localhost:5173

#### 2. UI Elements Test

Visit `http://localhost:5173` and check:

- [ ] **Navbar displays** with logo, menu items, cart icon
- [ ] **Navigation works** - click menu items (Home, Products, Services, Contact)
- [ ] **Hero Section visible** - "Sweet Moments Start Here" title
- [ ] **Products load** - 6 dessert cards displayed
- [ ] **Add to Cart works** - cart count increases in navbar
- [ ] **Featured section visible** - Strawberry cake showcase
- [ ] **Footer displays** - contact info and social links
- [ ] **Responsive design** - resize window, check mobile layout
- [ ] **No console errors** - open DevTools (F12), check Console tab

#### 3. Cart Test

- [ ] Add 2-3 products to cart
- [ ] Cart icon shows correct count
- [ ] Click cart icon → Cart page loads
- [ ] Products show with quantity controls
- [ ] Adjust quantities
- [ ] Remove items works
- [ ] Total price calculates correctly
- [ ] Checkout button available

#### 4. Authentication Test

- [ ] Click Login → Login page loads
- [ ] No login (redirect to login) when clicking Checkout
- [ ] Register form displays and submits
- [ ] User data saved locally
- [ ] Login with created account works
- [ ] User name shows in navbar after login
- [ ] Logout button appears
- [ ] Logout clears session

#### 5. API Integration Test

Open browser DevTools (F12) → Network tab and check:

```
✅ Products loaded from: http://localhost:8080/api/products
Status: 200
Response: Array of 6 products with id, name, price, description
```

---

## Performance Verification

### Backend Performance

```bash
# Response time test (should be < 100ms)
time curl -s http://localhost:8080/api/products > /dev/null

# Expected: real 0m0.XXXs (under 1 second)
```

### Frontend Performance

- [ ] Page loads within 2 seconds
- [ ] Smooth scrolling (no stuttering)
- [ ] Animations are fluid (not laggy)
- [ ] No memory leaks (check DevTools Performance)
- [ ] Console has no 404 errors

---

## Cross-Platform Testing

### Desktop (1920x1080)
- [ ] All elements visible
- [ ] Text readable
- [ ] Buttons clickable
- [ ] Hover effects work

### Tablet (768x1024)
- [ ] Mobile menu available
- [ ] Products arrange in 2 columns
- [ ] Touch interactions work
- [ ] No horizontal scroll needed

### Mobile (375x667)
- [ ] Mobile menu button visible
- [ ] Mobile menu opens/closes
- [ ] Products single column
- [ ] Cart responsive
- [ ] Forms accessible

---

## Browser Compatibility

Test in different browsers:

- [ ] Chrome/Chromium (latest)
- [ ] Firefox (latest)
- [ ] Safari (if on Mac)
- [ ] Edge (Windows)

**Expected:** Consistent appearance and functionality

---

## Common Issues & Solutions

### Issue: Port 8080 in use
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```
❌ FAIL → ✅ PASS

### Issue: MySQL connection error
```bash
# Verify MySQL running
mysql -u root -p -e "SELECT 1"

# Check credentials in application.properties
# Default: username=root, password=root
```
❌ FAIL → ✅ PASS

### Issue: npm dependencies error
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```
❌ FAIL → ✅ PASS

### Issue: Not seeing changes in frontend
```bash
# Clear browser cache
# Ctrl+Shift+Delete (Windows)
# Cmd+Shift+Delete (Mac)

# Or refresh with cache clear
Ctrl+Shift+R (Windows)
Cmd+Shift+R (Mac)
```
❌ FAIL → ✅ PASS

---

## Deployment Readiness Checklist

### Code Quality
- [ ] No console errors (frontend DevTools)
- [ ] No backend ERROR logs
- [ ] No TypeScript errors (if applicable)
- [ ] Code is formatted and clean

### Security
- [ ] Password hashing enabled (BCrypt)
- [ ] JWT tokens implemented
- [ ] CORS configured correctly
- [ ] No sensitive data in frontend

### Performance
- [ ] Queries have proper indexes
- [ ] Images properly sized
- [ ] Databases optimized
- [ ] No N+1 queries

### Documentation
- [ ] README.md complete
- [ ] SETUP_INSTRUCTIONS.md tested
- [ ] API_TESTING_GUIDE.md accurate
- [ ] Comments in critical code

### Deployment
- [ ] Production properties configured
- [ ] Database backups available
- [ ] Deployment scripts ready
- [ ] Rollback plan prepared

---

## Post-Deployment Check

After deploying to production:

### Backend
```bash
# Verify API is accessible
curl https://your-api-domain.com/api/products

# Status: 200 OK
# Response: Products data
```

### Frontend
```bash
# Verify site is accessible
curl https://your-website.com

# Status: 200 OK
# Response: HTML with React app
```

### Monitoring
- [ ] Check server CPU usage (< 50%)
- [ ] Check memory usage (< 70%)
- [ ] Monitor error logs
- [ ] Track response times
- [ ] Monitor database connections

---

## Rollback Plan

If something breaks in production:

1. **Stop affected service**
   ```bash
   # If backend issue
   kill <java-process-pid>
   
   # If frontend issue
   # Revert CDN/server to previous version
   ```

2. **Restore from backup**
   ```bash
   mysql bakery_db < backup.sql
   ```

3. **Deploy previous version**
   ```bash
   git checkout <previous-tag>
   mvn clean deploy
   npm run build && deploy
   ```

4. **Verify restoration**
   - Test all endpoints
   - Check database
   - Verify user data

---

## Sign-Off

- [ ] All checks passed
- [ ] Verified by: ________________
- [ ] Date: ________________
- [ ] Environment: ________________
- [ ] Notes: ____________________

---

## Support Contacts

| Role | Contact | Status |
|------|---------|--------|
| Backend Dev | - | ✅ Available |
| Frontend Dev | - | ✅ Available |
| DevOps | - | ✅ Available |
| DBA | - | ✅ Available |

---

## Quick Reference

### Critical URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080
- Database: MySQL localhost:3306

### Critical Ports
- Frontend: 5173
- Backend: 8080
- MySQL: 3306

### Critical Credentials
- Database User: root
- Database Password: root (default)
- Database Name: bakery_db

### Important Files
- Frontend config: `frontend/src/services/api.js`
- Backend config: `backend/src/main/resources/application.properties`
- Database schema: `database/bakery_schema.sql`

---

## Final Notes

✅ **Success Criteria:**
- All checks passed
- Manual testing verified
- API responding correctly
- Frontend displaying properly
- Database working as expected

❌ **Failure Criteria:**
- Any failed check
- Console errors present
- API returning errors
- UI not rendering
- Database unreachable

**Status:** 🟢 Ready for Production / 🔴 Not Ready

---

Remember: This checklist ensures reliability and identifies issues before they affect users. Take your time and verify each item carefully!

**Happy Baking! 🍰**
