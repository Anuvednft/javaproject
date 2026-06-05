# E-Commerce Web Application

A full-stack e-commerce platform built with **Spring Boot** backend and **React** frontend.

## Features
- 🔐 JWT Authentication (Register/Login)
- 🛍️ Product catalog with search and category filter
- 🛒 Shopping cart with real-time count badge
- 📦 Order placement and order history
- 👑 Admin dashboard: product CRUD, order management, stats

## Tech Stack
- **Backend**: Java 17, Spring Boot 3.2, Spring Security, JWT, Spring Data JPA
- **Frontend**: React 18, Vite, React Router v6, Axios, Context API
- **Database**: H2 (in-memory, zero setup) → MySQL ready

## How to Run

### Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
Server starts at **http://localhost:8080**
H2 Console at **http://localhost:8080/h2-console**

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
App starts at **http://localhost:5173**

## API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| GET | /api/products | Public | List products |
| POST | /api/cart/add | User | Add to cart |
| POST | /api/orders | User | Place order |
| GET | /api/admin/stats | Admin | Dashboard stats |

## Database
Uses H2 in-memory by default. To use MySQL, uncomment the MySQL config in `application.properties` and comment out H2 config.

## Project Structure
```
ecommerce-app/
├── backend/                 # Spring Boot REST API
│   └── src/main/java/com/ecommerce/
│       ├── config/          # Security, App Config
│       ├── controller/      # REST Controllers
│       ├── dto/             # Request/Response DTOs
│       ├── model/           # JPA Entities
│       ├── repository/      # JPA Repositories
│       ├── security/        # JWT Filter & Service
│       └── service/         # Business Logic
└── frontend/                # React App (Vite)
    └── src/
        ├── components/      # Navbar, ProductCard, ProtectedRoute
        ├── context/         # AuthContext, CartContext
        ├── pages/           # Home, Products, Cart, Orders, Admin
        └── services/        # API (axios)
```
