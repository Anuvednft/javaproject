# Resume Projects — Professional Documentation

> **Author:** [Your Name]
> **Technologies:** Java 17 · Spring Boot 3 · React 18 · Spring Security · JWT · Hibernate/JPA · MySQL / H2
> **Date:** 2024

---

## Table of Contents

1. [Project 1: E-Commerce Web Application](#project-1-e-commerce-web-application)
   - [Overview](#overview)
   - [Tech Stack](#tech-stack)
   - [Architecture](#architecture)
   - [Features](#features)
   - [API Documentation](#api-documentation)
   - [Database Schema](#database-schema)
   - [How to Run](#how-to-run-ecommerce)
2. [Project 2: Student Management System](#project-2-student-management-system)
   - [Overview](#overview-2)
   - [Tech Stack](#tech-stack-2)
   - [Architecture](#architecture-2)
   - [Features](#features-2)
   - [Database Schema](#database-schema-2)
   - [How to Run](#how-to-run-sms)
3. [Resume Summary](#resume-summary)

---

## Project 1: E-Commerce Web Application

### Overview

A full-stack, production-ready e-commerce platform with secure JWT authentication, complete product catalog management, shopping cart, order placement, and an admin dashboard — built using a modern React frontend and Spring Boot REST API backend.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, Axios, Context API |
| Backend | Java 17, Spring Boot 3.2, Spring Security 6 |
| Authentication | JWT (JSON Web Tokens) via `jjwt` library |
| ORM | Spring Data JPA (Hibernate 6) |
| Database | H2 (dev) / MySQL (prod) |
| Build Tool | Maven |
| Styling | Vanilla CSS, CSS Custom Properties |

### Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                      React Frontend (Port 5173)                    │
│  AuthContext  CartContext  |  Pages: Home/Products/Cart/Orders     │
│  services/api.js (Axios)  |  Admin: Dashboard / Products CRUD     │
└─────────────────────┬────────────────────────────────────────────┘
                       │ HTTP/REST (JWT in Authorization header)
┌─────────────────────▼────────────────────────────────────────────┐
│                   Spring Boot Backend (Port 8080)                  │
│                                                                    │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────────────┐   │
│  │ Controllers │  │   Services   │  │   Security Layer       │   │
│  │  AuthCtrl   │  │  AuthService │  │  JwtAuthFilter         │   │
│  │  ProductCtrl│  │  ProductSvc  │  │  SecurityConfig        │   │
│  │  CartCtrl   │  │  CartService │  │  ApplicationConfig     │   │
│  │  OrderCtrl  │  │  OrderService│  │  JwtService            │   │
│  │  AdminCtrl  │  └──────────────┘  └────────────────────────┘   │
│  └─────────────┘                                                   │
│                                                                    │
│  ┌──────────────────────────────────────────────┐                 │
│  │             JPA Repositories                  │                 │
│  │  User / Product / Category / Cart / Order     │                 │
│  └───────────────────┬──────────────────────────┘                 │
└──────────────────────┼─────────────────────────────────────────── ┘
                        │ JDBC
┌──────────────────────▼────────────────────────────────────────────┐
│                   H2 / MySQL Database                              │
│   users · categories · products · carts · cart_items              │
│   orders · order_items                                             │
└────────────────────────────────────────────────────────────────────┘
```

### Features

#### User Features
- **Registration & Login** — JWT-based authentication with BCrypt password hashing
- **Product Catalog** — Browse all products with search and category filter
- **Shopping Cart** — Add, update quantity, remove items, real-time cart badge
- **Order Placement** — Place orders from cart with shipping address, auto-stock deduction
- **Order History** — View all past orders with expandable details and status tracking

#### Admin Features
- **Dashboard** — Real-time stats: total users, products, orders, and revenue
- **Product Management** — Full CRUD with image URL, category assignment, soft-delete
- **Order Management** — View all orders, update status (Pending → Confirmed → Shipped → Delivered)
- **User Management** — View all registered users

### API Documentation

#### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user, returns JWT |
| POST | `/api/auth/login` | Public | Login with email/password, returns JWT |

#### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | Public | List all active products (supports `?search=` & `?categoryId=`) |
| GET | `/api/products/{id}` | Public | Get product by ID |
| GET | `/api/categories` | Public | List all categories |

#### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cart` | User | Get current user's cart |
| POST | `/api/cart/add` | User | Add item to cart `{productId, quantity}` |
| PUT | `/api/cart/items/{id}` | User | Update quantity `{quantity}` |
| DELETE | `/api/cart/items/{id}` | User | Remove item from cart |
| DELETE | `/api/cart/clear` | User | Clear entire cart |

#### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | User | Place order from cart `{shippingAddress}` |
| GET | `/api/orders/my` | User | Get all orders for current user |
| GET | `/api/orders/{id}` | User | Get specific order details |

#### Admin (requires ROLE_ADMIN)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/admin/stats` | Admin | Dashboard: users/products/orders/revenue counts |
| GET | `/api/admin/products` | Admin | All products including inactive |
| POST | `/api/admin/products` | Admin | Create product |
| PUT | `/api/admin/products/{id}` | Admin | Update product |
| DELETE | `/api/admin/products/{id}` | Admin | Soft-delete product |
| GET | `/api/admin/orders` | Admin | All orders sorted by date |
| PUT | `/api/admin/orders/{id}/status` | Admin | Update order status `{status}` |
| GET | `/api/admin/users` | Admin | List all registered users |

### Database Schema

```sql
-- Users & Roles
users (id, name, email, password, role)

-- Products & Categories
categories (id, name, description)
products (id, name, description, price, stock_quantity, image_url, category_id, active)

-- Shopping Cart
carts (id, user_id)
cart_items (id, cart_id, product_id, quantity)

-- Orders
orders (id, user_id, total_amount, status, shipping_address, created_at, updated_at)
order_items (id, order_id, product_id, quantity, unit_price)
```

### How to Run (E-Commerce) {#how-to-run-ecommerce}

#### Backend
```bash
cd ecommerce-app/backend
mvn spring-boot:run
# Backend starts at: http://localhost:8080
# H2 Console (dev): http://localhost:8080/h2-console
```

#### Frontend
```bash
cd ecommerce-app/frontend
npm install
npm run dev
# App opens at: http://localhost:5173
```

#### Test Credentials
- Register any new user via the UI, or:
- **Admin**: Create via H2 console, set role = `ROLE_ADMIN`

---

## Project 2: Student Management System

### Overview {#overview-2}

A complete web-based Student Management System for academic institutions to manage student records, track attendance, and record examination marks. Built with Spring Boot backend and Thymeleaf server-rendered views with a clean, modern dark UI.

### Tech Stack {#tech-stack-2}

| Layer | Technology |
|-------|-----------|
| Frontend | Thymeleaf (Server-Side Templates), HTML5, CSS3 |
| Backend | Java 17, Spring Boot 3.2 |
| ORM | Spring Data JPA (Hibernate 6) |
| Validation | Jakarta Bean Validation (Hibernate Validator) |
| Database | H2 (dev) / MySQL (prod) |
| Build Tool | Maven |

### Architecture {#architecture-2}

```
Browser
   │
   ▼ HTTP GET/POST (Form Submissions)
┌──────────────────────────────────────────────────┐
│           Spring MVC Controllers (Port 8081)      │
│  HomeController   → /                             │
│  StudentController→ /students/**                  │
│  AttendanceController → /attendance/**            │
│  MarksController  → /marks/**                     │
└────────────────┬─────────────────────────────────┘
                  │
┌─────────────────▼────────────────────────────────┐
│              Service Layer                        │
│  StudentService   AttendanceService  MarksService  │
└─────────────────┬────────────────────────────────┘
                  │
┌─────────────────▼────────────────────────────────┐
│          JPA Repositories (Hibernate)             │
│  StudentRepo  SubjectRepo  AttendanceRepo  MarksRepo │
└─────────────────┬────────────────────────────────┘
                  │ JDBC
┌─────────────────▼────────────────────────────────┐
│              H2 / MySQL Database                  │
│  students · subjects · attendance · marks         │
└───────────────────────────────────────────────────┘
                  │ Model
┌─────────────────▼────────────────────────────────┐
│          Thymeleaf Templates (HTML views)         │
│  index.html · students/ · attendance/ · marks/    │
└───────────────────────────────────────────────────┘
```

### Features {#features-2}

#### Student CRUD
- Add new students with full validation (email format, 10-digit phone, course, year)
- View all students with search by name/course
- Edit student information
- Soft-delete students (preserves data integrity)
- Detailed student profile showing performance summary

#### Attendance Management
- Mark attendance per student per subject for any date
- Status options: Present, Absent, Late
- View attendance report filtered by date
- Per-student attendance percentage calculation (auto-computed)
- Delete individual attendance records

#### Marks Management
- Add marks for students per subject and exam type (Quiz, Mid-Term, Final, Assignment, Project)
- Auto-computed percentage and letter grade (A+, A, B, C, D, F)
- Visual progress bars for marks percentage
- Average percentage across all exams
- Student-specific detailed marks report

#### Dashboard
- Overview statistics: total active students, attendance records
- Recent student list with quick actions
- Quick navigation cards for common tasks

### Database Schema {#database-schema-2}

```sql
students (id, name, email, phone, course, year, address, active)
subjects (id, name, code)
attendance (id, student_id, subject_id, date, status)
marks (id, student_id, subject_id, exam_type, marks_obtained, max_marks)
```

### How to Run (Student Management) {#how-to-run-sms}

```bash
cd student-management
mvn spring-boot:run
# App opens at: http://localhost:8081
# H2 Console: http://localhost:8081/h2-console
```

Sample data is automatically loaded with 5 subjects and 5 students.

---

## Resume Summary

### E-Commerce Web Application
**Java · Spring Boot · React · MySQL · REST API · JWT**

- Built a full-stack shopping platform with secure JWT-based user authentication (register/login) using Spring Security and BCrypt password encoding
- Implemented RESTful APIs following service-layer architecture with DTOs, repositories, and controllers cleanly separated
- Designed relational database schema for users, products, categories, carts, and orders with proper JPA entity relationships (`@OneToMany`, `@ManyToOne`)
- Developed React frontend with Context API for global auth and cart state management, React Router for client-side routing, and Axios for HTTP communication
- Built admin dashboard with real-time stats (revenue, user count, order count) and product/order management with CRUD operations
- Applied soft-delete for products and stock deduction on order placement to ensure data consistency

### Student Management System
**Java · Spring Boot · Hibernate · MySQL · Thymeleaf**

- Developed CRUD modules for student records, attendance tracking, and examination marks management using Spring MVC and Thymeleaf server-rendered views
- Used JPA repositories and Jakarta Bean Validation to enforce data integrity and reduce manual errors in student registration
- Implemented service-layer business logic including auto-computed attendance percentage and letter grade calculations
- Designed clean, responsive UI with sidebar navigation, data tables, and visual progress bars for marks
- Integrated backend-frontend via Thymeleaf model attributes and form submissions with proper redirect-after-post pattern

---

*Built with ❤️ using Java 17, Spring Boot 3, React 18, and H2/MySQL*
