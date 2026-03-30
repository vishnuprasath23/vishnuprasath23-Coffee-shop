-- Create Database
CREATE DATABASE IF NOT EXISTS bakery_db;
USE bakery_db;

-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DOUBLE NOT NULL,
    description TEXT,
    image_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_name (name),
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_email (email),
    UNIQUE KEY unique_username (username),
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    total_price DOUBLE NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_product_id (product_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Products
INSERT INTO products (name, price, description, image_url) VALUES
('Chocolate Cake', 29.99, 'Rich and decadent chocolate cake made with premium cocoa and layers of chocolate ganache', 'https://via.placeholder.com/300x300?text=Chocolate+Cake'),
('Vanilla Cake', 24.99, 'Classic vanilla cake with creamy buttercream frosting and a light, fluffy texture', 'https://via.placeholder.com/300x300?text=Vanilla+Cake'),
('Strawberry Cupcake', 14.99, 'Fresh strawberry cupcakes topped with whipped cream and real strawberry pieces', 'https://via.placeholder.com/300x300?text=Strawberry+Cupcake'),
('Coffee Latte Cake', 27.99, 'Espresso-infused chocolate cake with coffee buttercream, perfect for coffee lovers', 'https://via.placeholder.com/300x300?text=Coffee+Cake'),
('Cheesecake', 35.99, 'New York style cheesecake with graham cracker crust and berry topping', 'https://via.placeholder.com/300x300?text=Cheesecake'),
('Red Velvet Cake', 31.99, 'Velvety red cake with cream cheese frosting and classic red velvet charm', 'https://via.placeholder.com/300x300?text=Red+Velvet');

-- Verify the data
SELECT * FROM products;
SELECT * FROM users;
SELECT * FROM orders;
