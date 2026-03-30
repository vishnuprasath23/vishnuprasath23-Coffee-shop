# API Testing Guide

This guide provides curl commands to test all API endpoints.

## Prerequisites

- Backend running on `http://localhost:8080`
- curl installed (comes with most systems)
- Optional: Postman (for GUI testing)

---

## 1. Product Endpoints

### 1.1. Get All Products
```bash
curl -X GET http://localhost:8080/api/products
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Chocolate Cake",
    "price": 29.99,
    "description": "Rich and decadent chocolate cake...",
    "imageUrl": "https://via.placeholder.com/300x300?text=Chocolate+Cake",
    "createdAt": "2024-01-15T10:30:00",
    "updatedAt": "2024-01-15T10:30:00"
  },
  ...
]
```

### 1.2. Get Product by ID
```bash
curl -X GET http://localhost:8080/api/products/1
```

### 1.3. Create Product (Admin)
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

### 1.4. Update Product (Admin)
```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 32.99,
    "description": "Updated description"
  }'
```

### 1.5. Delete Product (Admin)
```bash
curl -X DELETE http://localhost:8080/api/products/1
```

### 1.6. Search Products
```bash
curl -X GET "http://localhost:8080/api/products/search?keyword=chocolate"
```

---

## 2. Authentication Endpoints

### 2.1. Register New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00",
    "updatedAt": "2024-01-15T10:30:00"
  }
}
```

### 2.2. Login User
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

**Response:** Same as register (returns token + user info)

---

## 3. Order Endpoints

### 3.1. Create Order (Requires Authentication)

First, get a token from login or register:

```bash
# Save the token from login response
TOKEN="your_jwt_token_here"

# Create order
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productId": 1,
    "quantity": 2,
    "totalPrice": 59.98
  }'
```

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "productId": 1,
  "quantity": 2,
  "totalPrice": 59.98,
  "status": "PENDING",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

### 3.2. Get User Orders (Requires Authentication)
```bash
curl -X GET http://localhost:8080/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

### 3.3. Get All Orders
```bash
curl -X GET http://localhost:8080/api/orders
```

### 3.4. Get Order by ID
```bash
curl -X GET http://localhost:8080/api/orders/1
```

### 3.5. Update Order Status (Admin)
```bash
curl -X PUT "http://localhost:8080/api/orders/1/status?status=COMPLETED" \
  -H "Authorization: Bearer $TOKEN"
```

Supported statuses: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED

### 3.6. Delete Order
```bash
curl -X DELETE http://localhost:8080/api/orders/1 \
  -H "Authorization: Bearer $TOKEN"
```

---

## Example Workflow: Complete User Journey

```bash
#!/bin/bash

# 1. Register a new user
echo "=== Registering user ==="
RESPONSE=$(curl -s -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "baker_jane",
    "email": "jane@sweetmoments.com",
    "password": "BakeMore123!"
  }')

# Extract token (requires jq: brew install jq or apt-get install jq)
TOKEN=$(echo $RESPONSE | jq -r '.token')
echo "Token: $TOKEN"

# 2. Get all products
echo -e "\n=== Getting products ==="
curl -s http://localhost:8080/api/products | jq '.'

# 3. Create an order
echo -e "\n=== Creating order ==="
curl -s -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productId": 2,
    "quantity": 1,
    "totalPrice": 24.99
  }' | jq '.'

# 4. Get user orders
echo -e "\n=== Getting user orders ==="
curl -s -X GET http://localhost:8080/api/orders \
  -H "Authorization: Bearer $TOKEN" | jq '.'

# 5. Update order status
echo -e "\n=== Updating order status ==="
curl -s -X PUT "http://localhost:8080/api/orders/1/status?status=COMPLETED" \
  -H "Authorization: Bearer $TOKEN" | jq '.'
```

---

## Error Handling

### Common Error Responses

#### Unauthorized (401)
```json
{
  "timestamp": "2024-01-15T10:30:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid or missing token"
}
```

**Solution:** Ensure you're passing the correct Bearer token in Authorization header

#### Bad Request (400)
```json
{
  "timestamp": "2024-01-15T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed"
}
```

**Solution:** Check your request body for missing or invalid fields

#### Not Found (404)
```json
{
  "timestamp": "2024-01-15T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Product not found"
}
```

**Solution:** Verify the ID exists or check the endpoint

#### Conflict (409)
```json
{
  "timestamp": "2024-01-15T10:30:00",
  "status": 409,
  "error": "Conflict",
  "message": "Email already registered"
}
```

**Solution:** Use a different email or check if account exists

---

## Testing with Postman

### Import Collection

1. Create a new Postman collection
2. Add requests with these settings:

**Register Request:**
- Method: POST
- URL: `http://localhost:8080/api/auth/register`
- Headers: `Content-Type: application/json`
- Body: `{"username": "test", "email": "test@test.com", "password": "Test123!"}`

**Login Request:**
- Method: POST
- URL: `http://localhost:8080/api/auth/login`
- Headers: `Content-Type: application/json`
- Body: `{"email": "test@test.com", "password": "Test123!"}`

**Get Products:**
- Method: GET
- URL: `http://localhost:8080/api/products`

**Create Order:**
- Method: POST
- URL: `http://localhost:8080/api/orders`
- Headers: 
  - `Content-Type: application/json`
  - `Authorization: Bearer {{token}}`
- Body: `{"productId": 1, "quantity": 2, "totalPrice": 59.98}`

---

## Performance Testing

### Load Testing Example (using Apache Bench)

```bash
# Install Apache Bench (if not installed)
# macOS: brew install httpd
# Linux: sudo apt-get install apache2-utils

# Test 1000 requests, 10 concurrent
ab -n 1000 -c 10 http://localhost:8080/api/products
```

### Expected Results
- Requests per second: 100+ (depends on system)
- Failed requests: 0
- Response time: < 100ms for reads

---

## Debugging Tips

### Enable Verbose Output
```bash
curl -v -X GET http://localhost:8080/api/products
```

### Pretty Print JSON
```bash
curl -s http://localhost:8080/api/products | python -m json.tool
```

### Save Response to File
```bash
curl -o products.json http://localhost:8080/api/products
```

### Check Response Headers
```bash
curl -i http://localhost:8080/api/products
```

---

## CORS Testing

Test from different origin:
```bash
curl -X OPTIONS http://localhost:8080/api/products \
  -H "Origin: http://localhost:5173" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: Content-Type"
```

Should see `Access-Control-Allow-*` headers in response.

---

## Token Inspection

### Decode JWT Token (requires jq)

```bash
# Decode JWT without verification
TOKEN="your_token_here"
echo $TOKEN | cut -d '.' -f2 | base64 -d | jq '.'
```

**Output:**
```json
{
  "sub": "1",
  "iat": 1705324200,
  "exp": 1705410600
}
```

---

For more information, see [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)
