# 🚗 Carvala – Full-Stack Automotive Marketplace & Admin Portal

A full-stack web application for browsing, listing, and managing automotive inventory, featuring a customer-facing storefront and a dedicated Admin Management Dashboard.

## 🛠️ Tech Stack
- **Frontend (Customer Portal):** React.js, Vite, Bootstrap, Axios
- **Admin Dashboard:** React.js, Vite, Role-Based Access Control
- **Backend API:** Node.js, Express.js, REST APIs, Multer (Image Uploads), JWT Authentication
- **Database:** MySQL (`carwaladb`)

## ✨ Key Features
- **Customer Storefront:** Browse available vehicles, filter by brand, view detailed technical specifications, and register/login securely.
- **Admin Portal:** Secure admin authentication, add/manage car brands, create vehicle listings with full specifications, and upload car profile images.
- **Database & Security:** Relational MySQL schema (`user`, `adminUser`, `brand`, `car`, `carImages`) with SHA-256 password hashing.

## 🚀 How to Run Locally
1. Import `setup.sql` into your local MySQL server (`carwaladb`).
2. Start the backend server:
   `cd backend && npm install && npm start`
3. Start the customer frontend:
   `cd frontend && npm install && npm run dev`
4. Start the admin panel:
   `cd admin-panel && npm install && npm run dev`
 
