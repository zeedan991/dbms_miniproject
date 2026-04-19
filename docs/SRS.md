# Software Requirements Specification (SRS)
## Gym Management System

**Project Title:** GymPro — Gym Management System  
**Subject:** Database Management Systems (DBMS) — Mini Project  
**Technology Stack:** React + Vite (Frontend), Node.js + Express (Backend), MySQL (Database)

---

## 1. Title, Abstract & Introduction

### Title
**GymPro: A Web-Based Gym Management System**

### Abstract
GymPro is a full-stack web application designed to digitize and streamline the daily operations of a fitness center. The system provides a centralized platform to manage gym members, trainers, membership plans, enrollments, payments, attendance tracking, equipment inventory, and personalized workout plans. Built using React, Node.js/Express, and MySQL, GymPro implements core DBMS concepts including normalized relational schemas, complex SQL queries (joins, subqueries, aggregations), stored procedures, triggers, and indexed tables to ensure efficient and reliable data management.

### Introduction
Traditional gym management involves large amounts of paper records and manual data tracking, which leads to inefficiency, errors, and poor customer experience. GymPro addresses these challenges by providing:
- Real-time digital records for all gym operations
- A secure, normalized MySQL database backend
- An intuitive, modern web-based interface
- Automated business logic via database triggers and stored procedures
- Analytical dashboards for revenue and attendance tracking

---

## 2. Software Development Life Cycle (SDLC)

This project follows the **Waterfall SDLC Model**:

| Phase | Activity |
|---|---|
| Requirements | Gathered through analysis of gym management needs |
| System Design | ER Diagram → Relational Model → Database Schema |
| Implementation | Frontend (React), Backend (Express), Database (MySQL) |
| Testing | Manual test cases for all CRUD operations |
| Maintenance | Documentation, code comments, README setup guide |

---

## 3. Functional Requirements

### FR-01: Member Management
- Register new gym members with personal details (name, email, phone, DOB, gender, address)
- View, update, and delete member records
- Track member status (Active / Inactive / Suspended)

### FR-02: Trainer Management
- Maintain trainer profiles with specialization, experience, and salary
- View number of members assigned to each trainer
- Add, edit, and remove trainers

### FR-03: Membership Plan Management
- Define multiple membership plans (Basic, Standard, Premium, Annual)
- Set plan duration, price, and shift (Morning / Evening / Both)
- Edit or delete plans

### FR-04: Enrollment Management
- Enroll members into plans with an assigned trainer
- Set start and end dates
- Track enrollment status (Active / Expired / Cancelled)

### FR-05: Payment Management
- Record payments against member enrollments
- Support multiple payment methods (Cash, Card, UPI, Bank Transfer)
- Track payment status (Paid / Pending / Failed)
- Display total revenue collected

### FR-06: Attendance Tracking
- Record member check-in and check-out times daily
- Calculate session duration
- Display today's attendance count

### FR-07: Equipment Inventory
- Maintain equipment records with category, purchase date, condition, and last serviced date
- Flag equipment needing repair

### FR-08: Workout Plan Management
- Assign personalized workout plans to members by trainers
- Specify goals and exercise lists with date range

### FR-09: Dashboard Analytics
- Display KPI cards: Active Members, Trainers, Enrollments, Revenue, Today's Attendance
- Monthly revenue bar chart
- Plan distribution pie chart
- Recent enrollment activity

---

## 4. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | Page load < 2 seconds; API response < 500ms |
| Security | Credentials stored in .env (not hardcoded) |
| Usability | Intuitive UI with responsive design |
| Reliability | MySQL foreign key constraints ensure data integrity |
| Scalability | REST API architecture allows future feature additions |
| Maintainability | MVC pattern (controllers + routes), modular React components |

---

## 5. System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   React + Vite (Frontend)                │
│   Dashboard | Members | Trainers | Plans | Payments      │
│   Attendance | Equipment | Workouts | Enrollments       │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP REST API (Axios)
┌──────────────────────▼──────────────────────────────────┐
│               Node.js + Express (Backend)                │
│   Routes → Controllers → SQL Queries via mysql2         │
└──────────────────────┬──────────────────────────────────┘
                       │ mysql2/promise connection pool
┌──────────────────────▼──────────────────────────────────┐
│                  MySQL 8.0 Database                      │
│   8 Tables | Views | Triggers | Stored Procedures       │
└─────────────────────────────────────────────────────────┘
```

---

## 6. Conclusion

GymPro demonstrates the practical application of DBMS concepts in a real-world scenario. The system uses normalized relational tables, complex SQL joins, aggregation pipelines, triggers for automated actions, and stored procedures for reusable business logic. The React frontend provides a premium, intuitive interface for gym staff to manage all operations efficiently.
