# Troubleshooting Guide

## Common Issues & Solutions

---

## 🔴 Database Issues

### Issue: Cannot Connect to MySQL
**Symptom**: `ERROR: java.sql.SQLNonTransientConnectionException`

**Causes**:
1. MySQL service not running
2. Wrong username/password
3. Database doesn't exist
4. Port 3306 in use

**Solutions**:

```bash
# 1. Check if MySQL is running
mysql -u root -p

# 2. Check MySQL service status
# Windows: Services > MySQL
# Mac: brew services list | grep mysql
# Linux: sudo service mysql status

# 3. Start MySQL if not running
# Windows: net start MySQL80
# Mac: brew services start mysql
# Linux: sudo service mysql start

# 4. Verify credentials in application.properties
# Check: spring.datasource.username=root
# Check: spring.datasource.password=root

# 5. Verify database exists
mysql -u root -p -e "SHOW DATABASES;" | grep bakery_db

# 6. If database missing, create it
mysql -u root -p < database/bakery_schema.sql
```

---

### Issue: MySQL Port Already in Use
**Symptom**: `Access denied for user 'root'@'localhost'`

**Solution**:
```bash
# Windows - Find and kill process on port 3306
netstat -ano | findstr :3306
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3306
kill -9 <PID>
```

---

### Issue: "bakery_db" Database Not Found
**Symptom**: `Unknown database 'bakery_db'`

**Solution**:
```bash
# Create database and tables
mysql -u root -p < database/bakery_schema.sql

# Verify
mysql -u root -p
USE bakery_db;
SHOW TABLES;
SELECT COUNT(*) FROM products;  # Should return 6
```

---

### Issue: Tables Not Created
**Symptom**: `Table 'products' doesn't exist`

**Solution**:
```bash
# Clear and recreate
mysql -u root -p
DROP DATABASE bakery_db;

# Re-run schema
mysql -u root -p < database/bakery_schema.sql

# If still failing, run SQL manually
mysql -u root -p
CREATE DATABASE bakery_db;
USE bakery_db;
-- Copy entire content of bakery_schema.sql
```

---

## 🔴 Backend Issues

### Issue: Port 8080 Already in Use
**Symptom**: `ERROR: Tomcat failed to start. Port 8080 already in use`

**Solutions**:

```bash
# Option 1: Find and kill the process
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>

# Option 2: Change port in application.properties
# Edit: backend/src/main/resources/application.properties
# Change: server.port=8080 to server.port=8081
```

---

### Issue: Maven Dependencies Not Downloading
**Symptom**: `java.io.FileNotFoundException: [filename] could not be found`

**Solutions**:

```bash
# Clear cache and forcefully update
cd backend
mvn clean install -U

# Or delete Maven cache and retry
# Windows: Delete %USERPROFILE%\.m2\repository
# Mac/Linux: rm -rf ~/.m2/repository
# Then: mvn clean install

# Check if MVN_REPO is configured correctly
mvn help:describe
```

---

### Issue: Java Version Mismatch
**Symptom**: `error: invalid source release X`

**Solutions**:

```bash
# Check installed Java version
java -version

# Should be 17+. If not, install Java 17
# Download from: https://www.oracle.com/java/technologies/downloads/

# Verify Maven recognizes correct Java
mvn -version

# Set JAVA_HOME if needed
# Windows: set JAVA_HOME=C:\Program Files\Java\jdk-17
# Mac/Linux: export JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-17.jdk/Contents/Home
```

---

### Issue: Backend Starts but No Endpoints Respond
**Symptom**: `curl: (7) Failed to connect to localhost:8080`

**Solutions**:

```bash
# 1. Verify backend is actually running
## Windows - Check task manager for java.exe
## Mac/Linux - ps aux | grep java

# 2. Check if firewall is blocking
## Windows - Check Windows Defender Firewall
## Mac - System Preferences > Security & Privacy
## Linux - sudo ufw status

# 3. Try different port
## Edit application.properties: server.port=9000
## Test: curl http://localhost:9000/api/products

# 4. Check logs for errors
# Look for ERROR or WARN in console output
# Search for: "Failed to bind"
```

---

### Issue: Compilation Errors
**Symptom**: `BUILD FAILURE: [Error] ... cannot find symbol`

**Solutions**:

```bash
# Clean and rebuild
mvn clean compile

# If specific class is missing
# 1. Check imports are correct
# 2. Run: mvn dependency:tree (verify all deps)
# 3. IDE: Maven > Reload Projects

# Delete generated files
rm -rf target/
mvn clean install
```

---

## 🔴 Frontend Issues

### Issue: Port 5173 Already in Use
**Symptom**: `Error: listen EADDRINUSE: address already in use :::5173`

**Solutions**:

```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>

# Or use different port in vite.config.js
# Change: port: 5174
```

---

### Issue: npm Dependencies Installation Fails
**Symptom**: `npm ERR! code ERESOLVE` or missing packages

**Solutions**:

```bash
cd frontend

# Option 1: Clear and reinstall
rm -rf node_modules package-lock.json
npm install

# Option 2: Force legacy dependency resolution
npm install --legacy-peer-deps

# Option 3: Clear npm cache
npm cache clean --force
npm install
```

---

### Issue: Cannot Find Module (React, Axios, etc.)
**Symptom**: `Cannot find module 'react'` or similar

**Solutions**:

```bash
cd frontend

# 1. Verify node_modules exists and is populated
ls node_modules | head

# 2. Reinstall all dependencies
npm install

# 3. Check package.json for required packages
cat package.json | grep dependencies

# 4. Install missing package manually
npm install react react-dom react-router-dom axios
```

---

### Issue: Frontend Cannot Connect to Backend
**Symptom**: `Network error` in browser console, API calls fail

**Solutions**:

```bash
# 1. Verify backend is running
curl http://localhost:8080/api/products

# 2. Check API base URL in code
# Location: frontend/src/services/api.js
# Should be: const API_BASE_URL = 'http://localhost:8080/api'

# 3. Check CORS is enabled on backend
# application.properties should have CORS config
# Or browser console will show CORS error

# 4. If using different port
# Edit api.js: change 8080 to your actual port
```

---

### Issue: Page Not Found / Blank Page
**Symptom**: White/blank screen on http://localhost:5173

**Solutions**:

```bash
# 1. Check if dev server is running
## Should see: "VITE v5.0.8" in terminal

# 2. Clear browser cache
## Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)

# 3. Hard refresh with cache clear
## Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# 4. Check browser console for errors
## F12 > Console tab
## Look for red ERROR messages

# 5. Verify index.html exists
ls index.html

# 6. Rebuild Vite
npm run build
npm run preview
```

---

### Issue: Styles Not Applying (Tailwind CSS)
**Symptom**: No styling, only plain HTML

**Solutions**:

```bash
# 1. Verify Tailwind is installed
npm list tailwindcss

# 2. Rebuild CSS
npm run build

# 3. Check tailwind.config.js exists
ls tailwind.config.js

# 4. Verify content path is correct
# Should include: "./src/**/*.{js,jsx}"

# 5. Dev server might not rebuild CSS
npm run dev

# 6. Clear browser cache and refresh
```

---

### Issue: Cart Data Not Persisting
**Symptom**: Cart empties on page refresh

**Solutions**:

```bash
# 1. Check localStorage is enabled
## DevTools > Application > Local Storage
## Should see "cart" key

# 2. Check CartContext is working
## Open DevTools > Application > Local Storage > localhost:5173
## Add item, refresh page, check if data is there

# 3. Verify localStorage isn't disabled
## Check Firefox: about:preferences (Data collection)
## Check Chrome: Settings > Privacy > Cookies

# 4. Clear localStorage and retry
## DevTools > Application > Local Storage > Delete All
## Close and reopen site
```

---

### Issue: Authentication Not Working
**Symptom**: Login fails, user data not saved

**Solutions**:

```bash
# 1. Check if user registration worked
## Try registering again with different email
## Check console for error messages

# 2. Verify backend auth endpoints
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# 3. Check localStorage for token
## DevTools > Application > Local Storage
## Should see "token" and "user" keys

# 4. Verify token is sent in requests
## DevTools > Network > Click API request > Headers
## Should see: Authorization: Bearer [token]
```

---

## 🔴 General / Cross-Application Issues

### Issue: Git Showing All files as Modified
**Symptom**: `git status` shows everything changed

**Solutions**:

```bash
# 1. Verify .gitignore exists
ls .gitignore

# 2. Add node_modules, target to gitignore
echo "node_modules/" >> .gitignore
echo "target/" >> .gitignore
echo ".idea/" >> .gitignore

# 3. Remove cached files
git rm -r --cached .
git add .
git commit -m "Update gitignore"
```

---

### Issue: Port Conflicts on System
**Symptom**: Multiple ports in use, everything conflicts

**Solutions**:

```bash
# Check all ports
# Windows: netstat -an
# Mac/Linux: netstat -an | grep LISTEN

# Kill specific processes
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>

# Use different ports
# Backend: server.port=9000 in application.properties
# Frontend: port: 5174 in vite.config.js
# MySQL: default 3306, change with --port flag
```

---

## ✅ Verification Commands

Quick commands to test everything works:

```bash
# Database
mysql -u root -p -e "USE bakery_db; SELECT COUNT(*) FROM products;"
# Expected output: 6

# Backend API
curl http://localhost:8080/api/products
# Expected: JSON array with products

# Frontend
curl http://localhost:5173
# Expected: HTML with React app

# Authentication
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"test123"}'
# Expected: JSON with token
```

---

## 🆘 Getting Help

### When Reporting Issues

Include:
1. **Error message** (full text, not summarized)
2. **Which component** (frontend/backend/database)
3. **Steps to reproduce**
4. **What you've tried**
5. **System info** (OS, Java version, Node version)

### Example Issue Report
```
I'm getting "Connection refused" error when starting the backend.
What I tried:
- Verified MySQL is running
- Checked credentials in application.properties
- Restarted MySQL service

Environment:
- Windows 10
- Java 17.0.1
- MySQL 8.0.32
- Maven 3.8.6

Full error:
java.sql.SQLNonTransientConnectionException: ...
```

---

## 📚 Online Resources

- **Java/Maven**: https://maven.apache.org/
- **Spring Boot**: https://spring.io/projects/spring-boot
- **React**: https://react.dev
- **MySQL**: https://dev.mysql.com/
- **Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com

---

## 🔥 Nuclear Options (Last Resort)

If nothing else works:

### Complete Reset - Backend
```bash
cd backend
mvn clean
rm -rf target .m2
rm -rf ~/.m2/repository
mvn install
mvn spring-boot:run
```

### Complete Reset - Frontend
```bash
cd frontend
rm -rf node_modules dist .vite
rm package-lock.json
npm install
npm run dev
```

### Complete Reset - Database
```bash
mysql -u root -p
DROP DATABASE bakery_db;

# Window closes, reconnect
mysql -u root -p < database/bakery_schema.sql
```

---

## ⚡ Pro Tips

1. **Keep logs visible** - Redirection hides errors: `mvn spring-boot:run 2>&1 | tee backend.log`
2. **Use verbose flags** - More info: `mvn clean install -X`, `npm install -verbose`
3. **Browser DevTools** - F12, Network tab shows all API calls
4. **Postman** - Great for testing APIs without curl
5. **Check ports early** - Before starting anything: `netstat -an | grep LISTEN`
6. **Read error messages carefully** - Usually tells you exactly what's wrong
7. **Check timestamps** - Verify files were actually modified
8. **Clear caches** - Browser, npm, Maven - they cache aggressively

---

## 📞 Quick Reference

| Command | Purpose |
|---------|---------|
| `mysql -u root -p` | Connect to MySQL |
| `mvn spring-boot:run` | Start backend |
| `npm run dev` | Start frontend |
| `java -version` | Check Java version |
| `npm -v` | Check npm version |
| `mvn -v` | Check Maven version |
| `netstat -ano \| findstr :8080` | Check port 8080 (Windows) |
| `lsof -i :8080` | Check port 8080 (Mac/Linux) |

---

**Still stuck? Check the SETUP_INSTRUCTIONS.md or try the QUICK_START.md again from the beginning.**

**Remember: Most issues are port conflicts or missing MySQL setup. Check those first! 🔧**
