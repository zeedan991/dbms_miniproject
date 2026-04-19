<div align="center">
  <img src="https://raw.githubusercontent.com/zeedan991/dbms_miniproject/main/docs/assets/banner.png" alt="GymPro Banner" width="100%" onerror="this.style.display='none'"/>
  
  <h1>🏋️ GymPro — Modern Gym Management System</h1>
  
  <p>
    <strong>A full-stack, enterprise-grade database management system built for fitness centers.</strong>
  </p>
  
  <p>
    <a href="#features"><img src="https://img.shields.io/badge/Features-8?color=06b6d4&style=for-the-badge"></a>
    <a href="#tech-stack"><img src="https://img.shields.io/badge/Stack-React%20%7C%20Node%20%7C%20MySQL-8b5cf6?style=for-the-badge"></a>
    <a href="#database-architecture"><img src="https://img.shields.io/badge/Database-3NF%20Normalized-10b981?style=for-the-badge"></a>
  </p>
</div>

---

## ⚡ Overview

**GymPro** transforms traditional gym administration into a seamless digital experience. Designed as a rigorous DBMS project, it features a **fully normalized MySQL relational database (3NF)** connected to a lightning-fast React frontend via a custom REST API.

From automated membership tracking to real-time revenue analytics, every interaction is powered by robust backend SQL logic including `JOIN`s, `Triggers`, `Views`, and `Stored Procedures`.

---

## 🔥 Key Features

- 📊 **Intelligent Dashboard** — Live KPIs, monthly revenue charts, and active membership pie charts.
- 👥 **Member & Staff Management** — Complete CRUD operations with search filtering and assignment tracking.
- 💳 **Payment Processing** — Track revenue, payment methods, and automated financial aggregations.
- 📅 **Attendance & Biometrics** — Live check-in/check-out tracking with session duration calculation.
- 🏋️ **Workout & Equipment Tracking** — Personalized routine assignments and inventory condition tracking.

---

## 🛠️ Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, Recharts | Premium dark UI with glassmorphism + dynamic charts |
| **Backend** | Node.js, Express.js | RESTful API controllers serving data seamlessly |
| **Database** | MySQL 8.0 (`mysql2`) | Complex relational schema with connection pooling |

---

## 🏗️ Database Architecture

Our database is rigorously designed following **Third Normal Form (3NF)** to ensure zero data redundancy and maximum integrity. 

- **8 Core Entities:** `Members`, `Trainers`, `MembershipPlans`, `Enrollments`, `Payments`, `Attendance`, `Equipment`, `WorkoutPlans`
- **Advanced SQL Implementation:**
  - Complex multi-table `JOIN` operations
  - Automated `TRIGGER` constraints (e.g., auto-updating member status upon enrollment)
  - Pre-computed `VIEW`s for analytics
  - `INDEX` optimizations for fast querying

---

## 🚀 Quick Start Guide

### 1. Database Setup
Ensure MySQL is running, then execute the main schema file:
```bash
mysql -u root -p gym_management < sql/queries.sql
```

### 2. Backend Initialization
```bash
cd server
npm install
npm run dev
# Server running on http://localhost:5000
```

### 3. Frontend Initialization
```bash
cd client
npm install
npm run dev
# Client running on http://localhost:5173
```

---

## 📁 Repository Structure

```text
dbms_miniproject/
├── client/                 # React UI + Vite Configuration
├── server/                 # Express API + Configuration
├── sql/
│   ├── queries.sql         # Main DDL & DML, Joins, Triggers
│   └── seed_extra.sql      # Additional mock data scaling
└── docs/
    ├── SRS.md              # Software Requirements Specification
    ├── ER_Diagram.md       # Relational Model Mapping
    └── TestCases.md        # Comprehensive UAT & QA
```

---
<div align="center">
  <p><i>DBMS Mini Project • Developed with 💻 and ☕</i></p>
</div>
