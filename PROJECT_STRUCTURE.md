# Project File Structure & Overview

## Complete Directory Tree

```
Sweet Moments Bakery/
│
├── README.md                          # Main project documentation
├── SETUP_INSTRUCTIONS.md              # Detailed setup and configuration guide
├── QUICK_START.md                     # Quick 5-minute startup guide
├── API_TESTING_GUIDE.md              # API endpoint testing with curl examples
├── .gitignore                         # Git ignore patterns
│
├── frontend/                          # React Vite Frontend Application
│   ├── index.html                     # HTML entry point
│   ├── package.json                   # npm dependencies and scripts
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   ├── .env.example                   # Environment variables template
│   │
│   └── src/
│       ├── main.jsx                   # React app entry point
│       ├── App.jsx                    # Main app component with routing
│       ├── App.css                    # Global styles
│       │
│       ├── components/                # Reusable React components
│       │   ├── Navbar.jsx             # Navigation bar with cart
│       │   ├── HeroSection.jsx        # Landing hero section
│       │   ├── ProductCard.jsx        # Product display card
│       │   ├── FeaturedSection.jsx    # Featured product showcase
│       │   ├── Footer.jsx             # Site footer
│       │   ├── Toast.jsx              # Notification component
│       │   └── LoadingSpinner.jsx     # Loading indicator
│       │
│       ├── pages/                     # Page components
│       │   ├── HomePage.jsx           # Home/landing page
│       │   ├── ProductsPage.jsx       # Products listing page
│       │   ├── CartPage.jsx           # Shopping cart page
│       │   ├── LoginPage.jsx          # User login page
│       │   ├── RegisterPage.jsx       # User registration page
│       │   ├── ServicesPage.jsx       # Services information page
│       │   └── ContactPage.jsx        # Contact form page
│       │
│       ├── services/                  # API service layer
│       │   └── api.js                 # Axios API client configuration
│       │
│       └── context/                   # React Context for state management
│           └── CartContext.jsx        # Shopping cart context provider
│
├── backend/                           # Spring Boot REST API
│   ├── pom.xml                        # Maven dependencies and build config
│   │
│   └── src/
│       └── main/
│           ├── java/com/sweetmoments/bakery/
│           │   ├── BakeryApplication.java       # Spring Boot main class
│           │   │
│           │   ├── controller/                  # REST API controllers
│           │   │   ├── ProductController.java   # Product endpoints
│           │   │   ├── AuthController.java      # Authentication endpoints
│           │   │   └── OrderController.java     # Order endpoints
│           │   │
│           │   ├── service/                     # Business logic services
│           │   │   ├── ProductService.java      # Product operations
│           │   │   ├── AuthService.java         # Authentication logic
│           │   │   ├── OrderService.java        # Order operations
│           │   │   └── JwtService.java          # JWT token handling
│           │   │
│           │   ├── repository/                  # JPA repositories (DB access)
│           │   │   ├── ProductRepository.java   # Product database queries
│           │   │   ├── UserRepository.java      # User database queries
│           │   │   └── OrderRepository.java     # Order database queries
│           │   │
│           │   ├── model/                       # JPA entities
│           │   │   ├── Product.java             # Product entity
│           │   │   ├── User.java                # User entity
│           │   │   └── Order.java               # Order entity
│           │   │
│           │   ├── dto/                         # Data Transfer Objects
│           │   │   ├── ProductDTO.java          # Product data transfer object
│           │   │   ├── UserDTO.java             # User data transfer object
│           │   │   ├── OrderDTO.java            # Order data transfer object
│           │   │   ├── OrderRequest.java        # Order creation request
│           │   │   ├── RegisterRequest.java     # User registration request
│           │   │   ├── LoginRequest.java        # User login request
│           │   │   └── AuthResponse.java        # Authentication response
│           │   │
│           │   └── config/                      # Configuration classes
│           │       └── SecurityConfig.java      # Security configuration
│           │
│           └── resources/
│               ├── application.properties               # Default config
│               └── application-prod.properties.example  # Production config template
│
└── database/                          # Database schema and initialization
    └── bakery_schema.sql              # MySQL database schema with sample data
```

---

## Frontend Files Overview

### Configuration Files
- **package.json** - NPM dependencies and scripts (dev, build, preview)
- **vite.config.js** - Vite build tool configuration
- **tailwind.config.js** - Tailwind CSS theme customization
- **postcss.config.js** - PostCSS plugins configuration
- **index.html** - HTML template with root div

### Components (`src/components/`)
Each component is a reusable React functional component:

| File | Purpose |
|------|---------|
| `Navbar.jsx` | Top navigation with logo, menu, cart icon, login/logout |
| `HeroSection.jsx` | Landing page hero with title and CTA button |
| `ProductCard.jsx` | Displays individual product with add to cart button |
| `FeaturedSection.jsx` | Highlights premium product with special styling |
| `Footer.jsx` | Site footer with contact info and social links |
| `Toast.jsx` | Success/error notification popup |
| `LoadingSpinner.jsx` | Loading indicator while fetching data |

### Pages (`src/pages/`)
Full-page components that use routing:

| File | Route | Purpose |
|------|-------|---------|
| `HomePage.jsx` | `/` | Home page with hero, products, featured section |
| `ProductsPage.jsx` | `/products` | All products listing page |
| `CartPage.jsx` | `/cart` | Shopping cart with quantity control |
| `LoginPage.jsx` | `/login` | User login form |
| `RegisterPage.jsx` | `/register` | User registration form |
| `ServicesPage.jsx` | `/services` | Services information |
| `ContactPage.jsx` | `/contact` | Contact form |

### Core Files
| File | Purpose |
|------|---------|
| `App.jsx` | Main app component with React Router setup |
| `main.jsx` | Entry point that mounts React app |
| `App.css` | Global styles and Tailwind imports |

### Services (`src/services/`)
- **api.js** - Axios instance with base URL, interceptors, and API functions

### Context (`src/context/`)
- **CartContext.jsx** - Global cart state management using React Context API

---

## Backend Files Overview

### Entry Point
- **BakeryApplication.java** - Spring Boot application main class with @SpringBootApplication

### Controllers (`controller/`)
REST API endpoint handlers:

| File | Purpose |
|------|---------|
| `ProductController.java` | GET/POST/PUT/DELETE products endpoints |
| `AuthController.java` | POST register/login endpoints |
| `OrderController.java` | GET/POST/PUT/DELETE orders endpoints |

### Services (`service/`)
Business logic implementation:

| File | Purpose |
|------|---------|
| `ProductService.java` | Product CRUD operations and search |
| `AuthService.java` | User registration and login logic |
| `OrderService.java` | Order creation and management |
| `JwtService.java` | JWT token generation and validation |

### Repositories (`repository/`)
Database access layer using Spring Data JPA:

| File | Purpose |
|------|---------|
| `ProductRepository.java` | Spring Data JPA interface for products |
| `UserRepository.java` | Spring Data JPA interface for users |
| `OrderRepository.java` | Spring Data JPA interface for orders |

### Models (`model/`)
JPA entity classes mapped to database tables:

| File | Table | Columns |
|------|-------|---------|
| `Product.java` | products | id, name, price, description, imageUrl |
| `User.java` | users | id, username, email, password |
| `Order.java` | orders | id, userId, productId, quantity, totalPrice, status |

### DTOs (`dto/`)
Data transfer objects for API requests/responses:

| File | Usage |
|------|-------|
| `ProductDTO.java` | Product response data |
| `UserDTO.java` | User response data |
| `OrderDTO.java` | Order response data |
| `RegisterRequest.java` | User registration request body |
| `LoginRequest.java` | User login request body |
| `OrderRequest.java` | Order creation request body |
| `AuthResponse.java` | Authentication response with token |

### Configuration (`config/`)
- **SecurityConfig.java** - Password encoder and security configuration

### Resources (`resources/`)
- **application.properties** - Default Spring Boot configuration
- **application-prod.properties.example** - Production configuration template

---

## Database Files (`database/`)

### bakery_schema.sql
Complete MySQL database setup:
- Creates `bakery_db` database if not exists
- Creates 3 tables: `products`, `users`, `orders`
- Adds 6 sample products
- Includes indexes for performance
- Uses UTF-8 character set

---

## Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main project overview and features |
| `SETUP_INSTRUCTIONS.md` | Complete installation and configuration guide |
| `QUICK_START.md` | 5-minute quick start instructions |
| `API_TESTING_GUIDE.md` | curl commands for testing all API endpoints |
| `.gitignore` | Files to exclude from version control |

---

## Key Technologies & Versions

### Frontend
- React 18.2.0
- Vite 5.0
- Tailwind CSS 3.4
- Axios 1.6.2
- React Router 6.20.0

### Backend
- Spring Boot 3.2.0
- Java 17
- Hibernate 6.x
- MySQL Connector 8.x
- JWT (jjwt) 0.12.3

### Database
- MySQL 8.0+

---

## Dependencies Overview

### Frontend (`package.json`)
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.2",
    "lucide-react": "^0.293.0"
  },
  "devDependencies": {
    "vite": "^5.0.8",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.31",
    "autoprefixer": "^10.4.16"
  }
}
```

### Backend (`pom.xml`)
Key dependencies:
- spring-boot-starter-web
- spring-boot-starter-data-jpa
- spring-boot-starter-validation
- spring-boot-starter-security
- mysql-connector-java
- jjwt (JWT)
- lombok

---

## Running the Application

### Quick Commands

```bash
# Database Setup
mysql -u root -p < database/bakery_schema.sql

# Backend
cd backend && mvn spring-boot:run

# Frontend (in another terminal)
cd frontend && npm install && npm run dev
```

### Expected URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api
- Products: http://localhost:8080/api/products
- Auth: http://localhost:8080/api/auth/*
- Orders: http://localhost:8080/api/orders

---

## File Sizes & Complexity

| Component | Lines of Code | Complexity |
|-----------|---------------|-----------|
| ProductCard.jsx | ~70 | Low |
| Navbar.jsx | ~110 | Medium |
| CartPage.jsx | ~150 | Medium |
| ProductController.java | ~80 | Medium |
| ProductService.java | ~90 | Medium |
| ProductRepository.java | ~15 | Low |
| AuthService.java | ~60 | Medium |
| OrderController.java | ~70 | Medium |

---

## Development Workflow

1. **Backend Development**
   - Edit Java files in `src/main/java`
   - mvn clean install
   - mvn spring-boot:run

2. **Frontend Development**
   - Edit React components in `src/components` or `src/pages`
   - npm run dev (hot reload enabled)
   - Browser auto-refreshes

3. **Database Changes**
   - Update `bakery_schema.sql`
   - Restart backend (Spring auto-detects schema changes)

---

## Next Steps

1. Read [QUICK_START.md](QUICK_START.md) to get running
2. Review [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) for detailed configuration
3. Use [API_TESTING_GUIDE.md](API_TESTING_GUIDE.md) to test endpoints
4. Start customizing and building!

---

**Total Files:** 50+  
**Total Lines of Code:** 3000+  
**Configuration Files:** 8  
**Documentation Files:** 4  

Ready to start building! 🍰
