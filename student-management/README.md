# Student Management System

A web-based student management system built with **Spring Boot** and **Thymeleaf**.

## Features
- 👥 Student CRUD with validation
- 📋 Attendance marking and reports
- 📝 Marks management with grades
- 📊 Dashboard with statistics

## Tech Stack
- **Backend**: Java 17, Spring Boot 3.2, Spring Data JPA (Hibernate)
- **Frontend**: Thymeleaf server-side templates, HTML5, CSS3
- **Validation**: Jakarta Bean Validation
- **Database**: H2 (in-memory, zero setup) → MySQL ready

## How to Run
```bash
mvn spring-boot:run
```
App starts at **http://localhost:8081**
H2 Console at **http://localhost:8081/h2-console**

> Sample data (5 students, 5 subjects) loads automatically.

## Modules
| URL | Module |
|-----|--------|
| / | Dashboard |
| /students | Student List |
| /students/new | Add Student |
| /students/{id}/view | Student Profile |
| /attendance/mark | Mark Attendance |
| /attendance/report | Attendance Report |
| /marks/add | Add Marks |
| /marks/report/{id} | Marks Report |

## Project Structure
```
student-management/
└── src/main/
    ├── java/com/student/
    │   ├── controller/    # MVC Controllers
    │   ├── model/         # JPA Entities
    │   ├── repository/    # JPA Repositories
    │   └── service/       # Business Logic
    └── resources/
        ├── templates/     # Thymeleaf HTML Templates
        │   ├── students/  # list, form, view
        │   ├── attendance/# mark, report
        │   └── marks/     # add, report
        ├── static/css/    # Global Stylesheet
        ├── application.properties
        └── data.sql       # Sample seed data
```
