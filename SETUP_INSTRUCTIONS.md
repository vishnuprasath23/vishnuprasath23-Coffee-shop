# Sweet Moments Bakery - Full Stack Application

## Project Overview

This is a complete full-stack bakery/dessert website with a React frontend and Spring Boot backend. The application includes product management, user authentication, and order management features.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Java 17+** - [Download](https://www.oracle.com/java/technologies/downloads/)
- **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MySQL 8.0+** - [Download](https://www.mysql.com/downloads/)
- **Git** - [Download](https://git-scm.com/)

### Verify Installations

```bash
# Check Java
java -version

# Check Maven
mvn -version

# Check Node.js and npm
node -v
npm -v

# Check MySQL
mysql --version
```

---

## Database Setup

### 1. Start MySQL Service

**Windows:**
```bash
# If MySQL is installed as a service, it should start automatically
# Or use MySQL Command Line Client
```

**Linux/Mac:**
```bash
brew services start mysql
# or
sudo service mysql start
```

### 2. Create Database and Tables

Open MySQL and execute the database schema:

```bash
# Connect to MySQL
mysql -u root -p

# Enter your password (default is often 'root' or blank)
```

Then run the SQL commands:

```sql
-- Copy and paste the entire content of `database/bakery_schema.sql`
```

**Or use command line:**

```bash
mysql -u root -p < database/bakery_schema.sql
```

### 3. Verify Database

```bash
mysql -u root -p
USE bakery_db;
SELECT * FROM products;
SHOW TABLES;
```

---

## Backend Setup (Spring Boot)

### 1. Navigate to Backend Directory

```bash
cd "backend"
```

### 2. Configure Database Connection

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=root  # Change if your MySQL password is different
spring.datasource.url=jdbc:mysql://localhost:3306/bakery_db
```

### 3. Build the Project

```bash
mvn clean install
```

This will:
- Download all dependencies
- Compile the project
- Run tests (if any)
- Create the JAR file

### 4. Run the Backend

```bash
# Option 1: Using Maven
mvn spring-boot:run

# Option 2: Run JAR directly (after build)
java -jar target/bakery-api-1.0.0.jar
```

**Expected Output:**
```
Started BakeryApplication in X.XXX seconds (JVM running for X.XXX)
Tomcat started on port(s): 8080 (http)
```

### 5. API Verification

Backend is running at: `http://localhost:8080`

Test the API:
```bash
# Get all products
curl http://localhost:8080/api/products

# Should return a JSON array of products
```

---

## Frontend Setup (React + Vite)

### 1. Navigate to Frontend Directory

```bash
cd "frontend"
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React
- React Router DOM
- Axios
- Tailwind CSS
- Lucide Icons

### 3. Configure API Endpoint

The frontend is configured to use `http://localhost:8080/api` as the base URL.

Edit if needed in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### 4. Run Development Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v5.0.8 ready in 32 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

The browser should automatically open to `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
npm run preview
```

---

## Folder Structure

```
Sweet Moments/
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── FeaturedSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ServicesPage.jsx
│   │   │   └── ContactPage.jsx
│   │   ├── services/           # API calls
│   │   │   └── api.js
│   │   ├── context/            # State management
│   │   │   └── CartContext.jsx
│   │   ├── App.jsx            # Main app component
│   │   ├── App.css            # Global styles
│   │   └── main.jsx           # Entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
│
├── backend/
│   ├── src/main/java/com/sweetmoments/bakery/
│   │   ├── controller/        # REST API endpoints
│   │   │   ├── ProductController.java
│   │   │   ├── AuthController.java
│   │   │   └── OrderController.java
│   │   ├── service/           # Business logic
│   │   │   ├── ProductService.java
│   │   │   ├── AuthService.java
│   │   │   ├── OrderService.java
│   │   │   └── JwtService.java
│   │   ├── repository/        # Database access
│   │   │   ├── ProductRepository.java
│   │   │   ├── UserRepository.java
│   │   │   └── OrderRepository.java
│   │   ├── model/            # JPA entities
│   │   │   ├── Product.java
│   │   │   ├── User.java
│   │   │   └── Order.java
│   │   ├── dto/              # Data transfer objects
│   │   │   ├── ProductDTO.java
│   │   │   ├── UserDTO.java
│   │   │   ├── AuthResponse.java
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   └── OrderDTO.java
│   │   ├── config/           # Configuration
│   │   │   └── SecurityConfig.java
│   │   └── BakeryApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── database/
│   └── bakery_schema.sql      # Database schema and sample data
│
└── README.md                   # This file
```

---

## Features

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Navigation with category browsing
- ✅ Product listing with filters
- ✅ Shopping cart management (localStorage)
- ✅ User authentication (login/register)
- ✅ Smooth animations and hover effects
- ✅ Toast notifications
- ✅ Loading spinners
- ✅ Beautiful UI with Tailwind CSS

### Backend Features
- ✅ RESTful API endpoints
- ✅ JWT authentication
- ✅ Product CRUD operations
- ✅ User authentication (register/login)
- ✅ Order management
- ✅ MySQL database integration
- ✅ Error handling and validation
- ✅ CORS enabled for frontend

### Database Features
- ✅ Products table with sample data
- ✅ Users table for authentication
- ✅ Orders table for order tracking
- ✅ Timestamps for auditing
- ✅ Proper indexes for performance

---

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `GET /api/products/search?keyword=xyz` - Search products

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

#### Example:
```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

### Orders
- `POST /api/orders` - Create new order (requires JWT)
- `GET /api/orders` - Get user orders (requires JWT)
- `GET /api/orders/{id}` - Get order by ID
- `PUT /api/orders/{id}/status?status=COMPLETED` - Update order status
- `DELETE /api/orders/{id}` - Delete order

#### Example:
```bash
# Create order (with JWT token)
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": 1,
    "quantity": 2,
    "totalPrice": 59.98
  }'
```

---

## Running Both Frontend and Backend Together

### Terminal 1 - Backend
```bash
cd backend
mvn spring-boot:run
# Backend runs on http://localhost:8080
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

Then open: **http://localhost:5173** in your browser

---

## Troubleshooting

### Issue: MySQL Connection Error
**Solution:**
1. Verify MySQL is running: `mysql -u root -p`
2. Check credentials in `application.properties`
3. Ensure database exists: `CREATE DATABASE bakery_db;`

### Issue: Port 8080 Already in Use
**Solution:**
```bash
# Find and kill the process using port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

### Issue: Frontend Cannot Connect to Backend
**Solution:**
1. Verify backend is running on port 8080
2. Check CORS configuration in `application.properties`
3. Verify API base URL in `src/services/api.js`

### Issue: npm Dependencies Error
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Maven Dependencies Not Downloading
**Solution:**
```bash
cd backend
mvn clean install -U
# -U forces update of dependencies
```

---

## Development Notes

### Adding New Products Programmatically

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Lemon Cake",
    "price": 25.99,
    "description": "Zesty lemon cake with lemon glaze",
    "imageUrl": "https://via.placeholder.com/300x300?text=Lemon+Cake"
  }'
```

### File Naming Conventions
- Controllers: `*Controller.java`
- Services: `*Service.java`
- Repositories: `*Repository.java`
- DTOs: `*DTO.java` or `*Request.java` / `*Response.java`
- Components (React): `*.jsx`
- Pages (React): `*Page.jsx`

### Environment Variables

For production, consider using environment variables:

**Backend (`application-prod.properties`):**
```properties
spring.datasource.password=${DB_PASSWORD}
app.jwt.secret=${JWT_SECRET}
```

**Frontend (`.env`):**
```
VITE_API_BASE_URL=https://api.sweetmoments.com
```

---

## Deployment

### Backend (Spring Boot JAR)
```bash
# Build production JAR
mvn clean package

# Deploy to server
scp target/bakery-api-1.0.0.jar user@server:/app/

# Run on server
java -jar bakery-api-1.0.0.jar
```

### Frontend (React Static Build)
```bash
# Build for production
npm run build

# Deploy to CDN or static server
# Upload contents of 'dist' folder to your hosting provider
```

---

## Security Considerations

⚠️ **Important:**
1. Change the JWT secret in `application.properties` before production
2. Use HTTPS in production
3. Implement rate limiting
4. Add proper input validation
5. Use environment variables for sensitive data
6. Implement proper error handling
7. Add authentication middleware for protected routes

---

## Support & License

For issues or questions, please refer to the code comments or create an issue in the repository.

---

## Quick Start Summary

```bash
# 1. Setup Database
mysql -u root -p < database/bakery_schema.sql

# 2. Start Backend (Terminal 1)
cd backend
mvn spring-boot:run

# 3. Start Frontend (Terminal 2)
cd frontend
npm install
npm run dev

# 4. Open Browser
# http://localhost:5173
```

**That's it! Your Sweet Moments Bakery application is running! 🍰**
