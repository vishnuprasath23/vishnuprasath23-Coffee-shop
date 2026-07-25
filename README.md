# 🍰 Sweet Moments Bakery - Full Stack Web Application

A modern, fully responsive bakery/dessert e-commerce website built with React and Spring Boot.

## 🎯 Overview

This project is a complete full-stack application for a premium bakery featuring:
- Product catalog with filtering
- Shopping cart management
- User authentication (registration/login)
- Order management system
- Beautiful, responsive UI
- JWT-based authentication
- RESTful API backend

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide Icons** - Icon library
- **React Router** - Navigation

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2** - Web framework
- **Spring Data JPA** - ORM
- **Hibernate** - JPA implementation
- **JWT** - Authentication
- **MySQL 8.0** - Database
- **Maven** - Build tool

## 📁 Project Structure

```
Sweet Moments/
├── frontend/              # React Vite application
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── backend/              # Spring Boot REST API
│   ├── src/
│   └── pom.xml
├── database/             # SQL schema
│   └── bakery_schema.sql
├── SETUP_INSTRUCTIONS.md # Detailed setup guide
└── README.md            # This file
```

## ⚡ Quick Start

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.8+

### Setup

1. **Database Setup**
   ```bash
   mysql -u root -p < database/bakery_schema.sql
   ```

2. **Backend (Terminal 1)**
   ```bash
   cd backend
   mvn spring-boot:run
   ```

3. **Frontend (Terminal 2)**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080/api

## 📚 Features

### User Features
- ✅ Browse products
- ✅ Add items to cart
- ✅ View cart with quantity adjustment
- ✅ User registration and login
- ✅ Checkout (simulated)
- ✅ Responsive mobile design
- ✅ Smooth animations

### Admin Features (API)
- ✅ Manage products (CRUD)
- ✅ View orders
- ✅ Update order status
- ✅ User management

## 🔗 API Documentation

### Products
```
GET /api/products           - List all products
GET /api/products/{id}      - Get product details
POST /api/products          - Create product
PUT /api/products/{id}      - Update product
DELETE /api/products/{id}   - Delete product
```

### Authentication
```
POST /api/auth/register     - Register new user
POST /api/auth/login        - Login user
```

### Orders
```
POST /api/orders                    - Create order
GET /api/orders                     - Get user orders
GET /api/orders/{id}                - Get order details
PUT /api/orders/{id}/status         - Update order status
DELETE /api/orders/{id}             - Cancel order
```

## 🎨 UI Components

- **Navbar** - Navigation with cart indicator
- **Hero Section** - Landing showcase
- **Product Cards** - Product display with add to cart
- **Featured Section** - Highlight premium items
- **Shopping Cart** - Full cart management
- **Authentication Pages** - Login and registration
- **Footer** - Site footer with contact info
- **Toast Notifications** - User feedback
- **Loading Spinner** - Progress indicator

## 🔐 Security Features

- JWT-based authentication
- Password hashing with BCrypt
- CORS enabled for frontend domain
- Input validation
- Protected API endpoints

## 📱 Responsive Design

- **Mobile** - Full mobile optimization
- **Tablet** - Optimized layout
- **Desktop** - Full feature display
- Smooth animations and transitions

## 🎯 Sample Products

The database includes sample products:
1. Chocolate Cake - $29.99
2. Vanilla Cake - $24.99
3. Strawberry Cupcake - $14.99
4. Coffee Latte Cake - $27.99
5. Cheesecake - $35.99
6. Red Velvet Cake - $31.99

## 🛠️ Configuration

### Backend Configuration
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bakery_db
spring.datasource.username=root
spring.datasource.password=root
```

### Frontend Configuration
Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## 📖 Detailed Setup

For comprehensive setup instructions, see [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)

## 🐛 Troubleshooting

### MySQL Connection Issues
```bash
# Check MySQL is running
mysql -u root -p

# Verify database exists
SHOW DATABASES;
```

### Port Already in Use
```bash
# Find and kill process on port 8080
# Windows: netstat -ano | findstr :8080
# Linux/Mac: lsof -i :8080
```

### Dependencies Issues
```bash
# Frontend
cd frontend && rm -rf node_modules && npm install

# Backend
cd backend && mvn clean install -U
```

## 📝 License

This project is open source and available for learning purposes.

## 🤝 Contributing

Feel free to fork and submit pull requests for improvements.

## 📞 Support

For issues or questions, please:
1. Check the SETUP_INSTRUCTIONS.md
2. Review the code comments
3. Check existing issues in the repo

---

**Ready to dive in? Start with the [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)! 🎉**

