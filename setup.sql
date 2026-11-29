CREATE DATABASE IF NOT EXISTS carwaladb;
USE carwaladb;

CREATE TABLE IF NOT EXISTS user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  phone VARCHAR(20),
  createdTimestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS adminUser (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  phone VARCHAR(20),
  createdTimestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS brand (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  description TEXT,
  imageName VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS car (
  id INT AUTO_INCREMENT PRIMARY KEY,
  model VARCHAR(100),
  brandId INT,
  price DECIMAL(12, 2),
  fuelType VARCHAR(50),
  mileage VARCHAR(50),
  engineType VARCHAR(100),
  transmissionType VARCHAR(50),
  power VARCHAR(50),
  color VARCHAR(50),
  dimensions VARCHAR(100),
  weight VARCHAR(50),
  storage VARCHAR(50),
  bodyType VARCHAR(50),
  seatingCapacity INT,
  safetyRatings VARCHAR(50),
  airbags INT,
  description TEXT,
  isActive TINYINT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS carImages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  carId INT,
  imageName VARCHAR(255),
  isProfileImage TINYINT DEFAULT 1
);

INSERT IGNORE INTO adminUser (firstName, lastName, email, password, phone)
VALUES ('Kartik', 'Admin', 'admin@carwala.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', '9876543210');

INSERT IGNORE INTO user (firstName, lastName, email, password, phone)
VALUES ('Kartik', 'User', 'user@carwala.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', '9876543210');

INSERT IGNORE INTO brand (id, name, description) VALUES (1, 'Tata Motors', 'Indian automotive manufacturer');
INSERT IGNORE INTO car (id, model, brandId, price, fuelType, mileage, engineType, transmissionType, power, color, bodyType, seatingCapacity, safetyRatings, airbags, description, isActive)
VALUES (1, 'Nexon EV', 1, 1450000, 'Electric', '312 km/charge', 'Permanent Magnet Synchronous', 'Automatic', '129 bhp', 'Teal Blue', 'SUV', 5, '5 Star', 6, 'Top electric compact SUV', 1);
