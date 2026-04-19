# ER Diagram & Relational Model
## Gym Management System

---

## 1. Entities and Attributes

### Members
- **member_id** (PK), first_name, last_name, email, phone, dob, gender, address, join_date, status

### Trainers
- **trainer_id** (PK), first_name, last_name, email, phone, specialization, experience_yrs, salary, join_date, status

### MembershipPlans
- **plan_id** (PK), plan_name, duration_months, price, shift, description

### Enrollments
- **enrollment_id** (PK), member_id (FK), plan_id (FK), trainer_id (FK), start_date, end_date, status

### Payments
- **payment_id** (PK), member_id (FK), enrollment_id (FK), amount, payment_date, payment_method, status

### Attendance
- **attendance_id** (PK), member_id (FK), check_in, check_out, att_date

### Equipment
- **equipment_id** (PK), name, category, purchase_date, condition_status, last_serviced

### WorkoutPlans
- **workout_id** (PK), trainer_id (FK), member_id (FK), goal, exercises, start_date, end_date

---

## 2. ER Diagram (Text Representation)

```
┌─────────────────┐       ENROLLS IN        ┌──────────────────────┐
│    MEMBERS      │─────────────────────────▶│   MembershipPlans    │
│  (member_id PK) │                          │   (plan_id PK)       │
│  first_name     │◀──────────────────────── │   plan_name          │
│  last_name      │        HAS               │   duration_months    │
│  email          │                          │   price              │
│  phone          │                          │   shift              │
│  dob            │                          └──────────────────────┘
│  gender         │
│  address        │──────────────────────────▶┌──────────────────────┐
│  join_date      │     IS ASSIGNED TO        │     TRAINERS         │
│  status         │                           │  (trainer_id PK)     │
└─────────────────┘                           │  first_name          │
        │                                     │  last_name           │
        │ HAS                                 │  email               │
        ▼                                     │  specialization      │
┌─────────────────┐                           │  experience_yrs      │
│   ATTENDANCE    │                           │  salary              │
│  (att_id PK)    │                           └──────────────────────┘
│  member_id FK   │                                    │
│  check_in       │                                    │ CREATES
│  check_out      │                                    ▼
│  att_date       │                         ┌──────────────────────┐
└─────────────────┘                         │   WorkoutPlans       │
        │                                   │  (workout_id PK)     │
        │                                   │  trainer_id FK       │
┌─────────────────┐                         │  member_id FK        │
│    PAYMENTS     │                         │  goal                │
│  (payment_id PK)│                         │  exercises           │
│  member_id FK   │                         │  start_date          │
│  enrollment_id  │                         │  end_date            │
│  amount         │                         └──────────────────────┘
│  payment_method │
│  status         │         ┌──────────────────────┐
└─────────────────┘         │     EQUIPMENT        │
                            │  (equipment_id PK)   │
                            │  name                │
                            │  category            │
                            │  condition_status    │
                            │  last_serviced       │
                            └──────────────────────┘
```

### Relationships
| Relationship | Cardinality | Description |
|---|---|---|
| Members ENROLLS IN MembershipPlans | M:N (via Enrollments) | A member can enroll in multiple plans; a plan can have many members |
| Members IS ASSIGNED TO Trainers | M:N (via Enrollments) | A member can have one trainer per enrollment; a trainer can have many members |
| Members HAS Attendance | 1:N | One member has many attendance records |
| Members HAS Payments | 1:N | One member can make multiple payments |
| Trainers CREATES WorkoutPlans | 1:N | One trainer creates many workout plans |
| Members HAS WorkoutPlans | 1:N | One member can have multiple workout plans |

---

## 3. Relational Model (Normalization to 3NF)

### 3.1 First Normal Form (1NF)
All tables satisfy 1NF:
- Every attribute contains atomic (indivisible) values
- No repeating groups or arrays
- Each table has a primary key

### 3.2 Second Normal Form (2NF)
All tables satisfy 2NF:
- Are in 1NF
- No partial dependencies (every non-key attribute is fully dependent on the entire primary key)
- Since all tables use single-column surrogate PKs (AUTO_INCREMENT), there are no composite key partial dependencies

### 3.3 Third Normal Form (3NF)
All tables satisfy 3NF:
- Are in 2NF
- No transitive dependencies (non-key attributes depend only on the PK, not on other non-key attributes)

**Example — Enrollments table:**
- `status` depends on `enrollment_id` ✅ (not on member_id or plan_id separately)
- `plan_name` and `price` are NOT stored in Enrollments — they live in `MembershipPlans` ✅ (no transitive dependency)

### 3.4 Final Relational Schema

```
Members(member_id*, first_name, last_name, email, phone, dob, gender, address, join_date, status)

Trainers(trainer_id*, first_name, last_name, email, phone, specialization, experience_yrs, salary, join_date, status)

MembershipPlans(plan_id*, plan_name, duration_months, price, shift, description)

Enrollments(enrollment_id*, member_id→Members, plan_id→MembershipPlans, trainer_id→Trainers, start_date, end_date, status)

Payments(payment_id*, member_id→Members, enrollment_id→Enrollments, amount, payment_date, payment_method, status)

Attendance(attendance_id*, member_id→Members, check_in, check_out, att_date)

Equipment(equipment_id*, name, category, purchase_date, condition_status, last_serviced)

WorkoutPlans(workout_id*, trainer_id→Trainers, member_id→Members, goal, exercises, start_date, end_date)

PaymentAuditLog(log_id*, payment_id→Payments, old_status, new_status, changed_at)
```

> **Legend:** `*` = Primary Key, `→` = Foreign Key reference

---

## 4. Foreign Key Constraints

| Table | Foreign Key | References | On Delete |
|---|---|---|---|
| Enrollments | member_id | Members.member_id | CASCADE |
| Enrollments | plan_id | MembershipPlans.plan_id | RESTRICT |
| Enrollments | trainer_id | Trainers.trainer_id | SET NULL |
| Payments | member_id | Members.member_id | CASCADE |
| Payments | enrollment_id | Enrollments.enrollment_id | CASCADE |
| Attendance | member_id | Members.member_id | CASCADE |
| WorkoutPlans | trainer_id | Trainers.trainer_id | CASCADE |
| WorkoutPlans | member_id | Members.member_id | CASCADE |
