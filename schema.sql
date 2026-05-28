-- TechZone Store — Database Schema
CREATE DATABASE IF NOT EXISTS techzone_store
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE techzone_store;

CREATE TABLE store_config (
  id INT PRIMARY KEY DEFAULT 1,
  store_name VARCHAR(100) DEFAULT 'TechZone',
  tagline VARCHAR(255), currency VARCHAR(10) DEFAULT '\u20bd',
  contact_email VARCHAR(150), contact_phone VARCHAR(50),
  address VARCHAR(255),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE hero (id INT PRIMARY KEY DEFAULT 1,
  title VARCHAR(255), subtitle TEXT,
  button_text VARCHAR(100), badge VARCHAR(100));

CREATE TABLE categories (id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100), icon VARCHAR(10),
  description VARCHAR(255), color VARCHAR(100),
  sort_order INT DEFAULT 0);

CREATE TABLE products (id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(200), description TEXT,
  price DECIMAL(12,2), old_price DECIMAL(12,2),
  image VARCHAR(10), category_id VARCHAR(50),
  rating DECIMAL(2,1), reviews INT, stock INT,
  featured TINYINT(1), specs JSON,
  FOREIGN KEY (category_id) REFERENCES categories(id));

CREATE TABLE orders (id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(150), customer_email VARCHAR(150),
  total_price DECIMAL(12,2), status ENUM('new','processing','shipped'),
  items JSON);

-- 6 categories + 16 products pre-filled