-- =============================================================
--  GYM MANAGEMENT SYSTEM — ALL SQL QUERIES
--  Project: DBMS Mini Project (SE-B)
--  Database: MySQL 8.0
--  Description: All queries used in the Gym Management System
-- =============================================================

-- ============================================================
-- SECTION 1: DATABASE CREATION
-- ============================================================
CREATE DATABASE IF NOT EXISTS gym_management;
USE gym_management;


-- ============================================================
-- SECTION 2: DDL — CREATE TABLES
-- ============================================================

-- Table: MembershipPlans (no FK, created first)
CREATE TABLE IF NOT EXISTS MembershipPlans (
    plan_id         INT AUTO_INCREMENT PRIMARY KEY,
    plan_name       VARCHAR(50) NOT NULL,
    duration_months INT NOT NULL,
    price           DECIMAL(10,2) NOT NULL,
    shift           ENUM('Morning', 'Evening', 'Both') DEFAULT 'Both',
    description     TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Trainers
CREATE TABLE IF NOT EXISTS Trainers (
    trainer_id       INT AUTO_INCREMENT PRIMARY KEY,
    first_name       VARCHAR(50) NOT NULL,
    last_name        VARCHAR(50) NOT NULL,
    email            VARCHAR(100) UNIQUE NOT NULL,
    phone            VARCHAR(15) NOT NULL,
    specialization   VARCHAR(100),
    experience_yrs   INT DEFAULT 0,
    salary           DECIMAL(10,2) NOT NULL,
    join_date        DATE DEFAULT (CURRENT_DATE),
    status           ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Members
CREATE TABLE IF NOT EXISTS Members (
    member_id    INT AUTO_INCREMENT PRIMARY KEY,
    first_name   VARCHAR(50) NOT NULL,
    last_name    VARCHAR(50) NOT NULL,
    email        VARCHAR(100) UNIQUE NOT NULL,
    phone        VARCHAR(15) NOT NULL,
    dob          DATE,
    gender       ENUM('Male', 'Female', 'Other'),
    address      TEXT,
    join_date    DATE DEFAULT (CURRENT_DATE),
    status       ENUM('Active', 'Inactive', 'Suspended') DEFAULT 'Active',
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Enrollments (Members enrolled in plans with a trainer)
CREATE TABLE IF NOT EXISTS Enrollments (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id     INT NOT NULL,
    plan_id       INT NOT NULL,
    trainer_id    INT,
    start_date    DATE NOT NULL,
    end_date      DATE NOT NULL,
    status        ENUM('Active', 'Expired', 'Cancelled') DEFAULT 'Active',
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id)  REFERENCES Members(member_id)        ON DELETE CASCADE,
    FOREIGN KEY (plan_id)    REFERENCES MembershipPlans(plan_id)  ON DELETE RESTRICT,
    FOREIGN KEY (trainer_id) REFERENCES Trainers(trainer_id)      ON DELETE SET NULL
);

-- Table: Payments
CREATE TABLE IF NOT EXISTS Payments (
    payment_id      INT AUTO_INCREMENT PRIMARY KEY,
    member_id       INT NOT NULL,
    enrollment_id   INT NOT NULL,
    amount          DECIMAL(10,2) NOT NULL,
    payment_date    DATE DEFAULT (CURRENT_DATE),
    payment_method  ENUM('Cash', 'Card', 'UPI', 'Bank Transfer') DEFAULT 'Cash',
    status          ENUM('Paid', 'Pending', 'Failed') DEFAULT 'Paid',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id)     REFERENCES Members(member_id)         ON DELETE CASCADE,
    FOREIGN KEY (enrollment_id) REFERENCES Enrollments(enrollment_id) ON DELETE CASCADE
);

-- Table: Attendance
CREATE TABLE IF NOT EXISTS Attendance (
    attendance_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id     INT NOT NULL,
    check_in      DATETIME NOT NULL,
    check_out     DATETIME,
    att_date      DATE NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES Members(member_id) ON DELETE CASCADE
);

-- Table: Equipment
CREATE TABLE IF NOT EXISTS Equipment (
    equipment_id   INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(100) NOT NULL,
    category       VARCHAR(50),
    purchase_date  DATE,
    condition_status ENUM('Excellent', 'Good', 'Fair', 'Needs Repair') DEFAULT 'Good',
    last_serviced  DATE,
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: WorkoutPlans
CREATE TABLE IF NOT EXISTS WorkoutPlans (
    workout_id   INT AUTO_INCREMENT PRIMARY KEY,
    trainer_id   INT NOT NULL,
    member_id    INT NOT NULL,
    goal         VARCHAR(100),
    exercises    TEXT,
    start_date   DATE NOT NULL,
    end_date     DATE NOT NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES Trainers(trainer_id) ON DELETE CASCADE,
    FOREIGN KEY (member_id)  REFERENCES Members(member_id)   ON DELETE CASCADE
);


-- ============================================================
-- SECTION 3: DML — INSERT SEED DATA
-- ============================================================

-- Membership Plans
INSERT INTO MembershipPlans (plan_name, duration_months, price, shift, description) VALUES
('Basic',    1,  999.00, 'Morning', 'Access to gym floor, basic equipment'),
('Standard', 3,  2499.00, 'Both',   'Full access + 1 trainer session/week'),
('Premium',  6,  4499.00, 'Both',   'Full access + unlimited trainer sessions + diet plan'),
('Annual',   12, 7999.00, 'Both',   'Full year access + all premium benefits');

-- Trainers
INSERT INTO Trainers (first_name, last_name, email, phone, specialization, experience_yrs, salary) VALUES
('Arjun',   'Sharma',  'arjun.sharma@gym.com',  '9876543210', 'Weight Training',    5, 35000.00),
('Priya',   'Mehta',   'priya.mehta@gym.com',   '9876543211', 'Yoga & Flexibility', 3, 28000.00),
('Rahul',   'Singh',   'rahul.singh@gym.com',   '9876543212', 'Cardio & HIIT',      7, 40000.00),
('Sneha',   'Patil',   'sneha.patil@gym.com',   '9876543213', 'Nutrition Planning', 4, 32000.00),
('Vikram',  'Nair',    'vikram.nair@gym.com',   '9876543214', 'CrossFit',           6, 38000.00);

-- Members
INSERT INTO Members (first_name, last_name, email, phone, dob, gender, address) VALUES
('Zeedan',   'Khan',     'zeedan.khan@email.com',    '9000000001', '2002-05-15', 'Male',   'Mumbai, Maharashtra'),
('Aisha',    'Shaikh',   'aisha.shaikh@email.com',   '9000000002', '2001-11-20', 'Female', 'Pune, Maharashtra'),
('Rohit',    'Desai',    'rohit.desai@email.com',    '9000000003', '1999-03-10', 'Male',   'Nashik, Maharashtra'),
('Pooja',    'Joshi',    'pooja.joshi@email.com',    '9000000004', '2000-07-25', 'Female', 'Nagpur, Maharashtra'),
('Sameer',   'Kulkarni', 'sameer.k@email.com',       '9000000005', '1998-12-01', 'Male',   'Aurangabad, Maharashtra'),
('Nisha',    'Gupta',    'nisha.gupta@email.com',    '9000000006', '2003-04-14', 'Female', 'Mumbai, Maharashtra'),
('Aman',     'Rao',      'aman.rao@email.com',       '9000000007', '2001-09-30', 'Male',   'Thane, Maharashtra'),
('Divya',    'Pillai',   'divya.pillai@email.com',   '9000000008', '2000-01-17', 'Female', 'Mumbai, Maharashtra'),
('Harsh',    'Verma',    'harsh.verma@email.com',    '9000000009', '1997-06-22', 'Male',   'Pune, Maharashtra'),
('Simran',   'Bhatia',   'simran.bhatia@email.com',  '9000000010', '2002-08-05', 'Female', 'Mumbai, Maharashtra');

-- Enrollments
INSERT INTO Enrollments (member_id, plan_id, trainer_id, start_date, end_date, status) VALUES
(1,  2, 1, '2026-01-01', '2026-04-01', 'Active'),
(2,  3, 2, '2026-01-15', '2026-07-15', 'Active'),
(3,  1, 3, '2026-02-01', '2026-03-01', 'Expired'),
(4,  4, 4, '2026-01-01', '2027-01-01', 'Active'),
(5,  2, 5, '2026-02-01', '2026-05-01', 'Active'),
(6,  3, 1, '2026-03-01', '2026-09-01', 'Active'),
(7,  1, 2, '2026-03-15', '2026-04-15', 'Active'),
(8,  2, 3, '2026-01-10', '2026-04-10', 'Active'),
(9,  4, 4, '2025-12-01', '2026-12-01', 'Active'),
(10, 3, 5, '2026-02-20', '2026-08-20', 'Active');

-- Payments
INSERT INTO Payments (member_id, enrollment_id, amount, payment_date, payment_method, status) VALUES
(1,  1,  2499.00, '2026-01-01', 'UPI',          'Paid'),
(2,  2,  4499.00, '2026-01-15', 'Card',         'Paid'),
(3,  3,   999.00, '2026-02-01', 'Cash',         'Paid'),
(4,  4,  7999.00, '2026-01-01', 'Bank Transfer','Paid'),
(5,  5,  2499.00, '2026-02-01', 'UPI',          'Paid'),
(6,  6,  4499.00, '2026-03-01', 'Card',         'Paid'),
(7,  7,   999.00, '2026-03-15', 'Cash',         'Paid'),
(8,  8,  2499.00, '2026-01-10', 'UPI',          'Paid'),
(9,  9,  7999.00, '2025-12-01', 'Card',         'Paid'),
(10, 10, 4499.00, '2026-02-20', 'UPI',          'Paid');

-- Attendance (sample records)
INSERT INTO Attendance (member_id, check_in, check_out, att_date) VALUES
(1, '2026-04-19 06:30:00', '2026-04-19 08:00:00', '2026-04-19'),
(2, '2026-04-19 07:00:00', '2026-04-19 09:00:00', '2026-04-19'),
(3, '2026-04-19 17:00:00', '2026-04-19 18:30:00', '2026-04-19'),
(4, '2026-04-19 06:00:00', '2026-04-19 07:30:00', '2026-04-19'),
(5, '2026-04-19 08:00:00', '2026-04-19 09:30:00', '2026-04-19'),
(1, '2026-04-18 06:30:00', '2026-04-18 08:00:00', '2026-04-18'),
(2, '2026-04-18 07:00:00', '2026-04-18 09:00:00', '2026-04-18'),
(6, '2026-04-18 17:00:00', '2026-04-18 18:30:00', '2026-04-18'),
(7, '2026-04-18 06:00:00', '2026-04-18 07:30:00', '2026-04-18'),
(8, '2026-04-18 08:00:00', '2026-04-18 09:30:00', '2026-04-18');

-- Equipment
INSERT INTO Equipment (name, category, purchase_date, condition_status, last_serviced) VALUES
('Treadmill A',       'Cardio',          '2023-06-01', 'Good',        '2026-01-15'),
('Treadmill B',       'Cardio',          '2023-06-01', 'Excellent',   '2026-02-10'),
('Dumbbell Set 5kg',  'Free Weights',    '2022-01-10', 'Good',        '2025-12-01'),
('Dumbbell Set 10kg', 'Free Weights',    '2022-01-10', 'Excellent',   '2025-12-01'),
('Barbell Set',       'Free Weights',    '2021-03-15', 'Fair',        '2025-10-20'),
('Bench Press',       'Strength',        '2022-05-20', 'Good',        '2026-01-05'),
('Squat Rack',        'Strength',        '2022-05-20', 'Excellent',   '2026-01-05'),
('Rowing Machine',    'Cardio',          '2024-01-15', 'Excellent',   '2026-03-10'),
('Cycling Bike',      'Cardio',          '2023-09-01', 'Good',        '2026-02-20'),
('Elliptical',        'Cardio',          '2023-09-01', 'Needs Repair','2025-11-15');

-- Workout Plans
INSERT INTO WorkoutPlans (trainer_id, member_id, goal, exercises, start_date, end_date) VALUES
(1, 1, 'Muscle Gain',     'Bench Press x3, Squats x3, Deadlift x3, Pull-ups x4',          '2026-01-01', '2026-04-01'),
(2, 2, 'Flexibility',     'Sun Salutation, Warrior Pose, Forward Bend, Pigeon Pose',       '2026-01-15', '2026-07-15'),
(3, 3, 'Fat Loss',        'Treadmill 30min, HIIT Circuit, Jump Rope, Burpees',             '2026-02-01', '2026-03-01'),
(4, 4, 'General Fitness', 'Full Body Circuit, Core Work, Stretching, Light Cardio',        '2026-01-01', '2027-01-01'),
(5, 5, 'CrossFit',        'Box Jumps x4, Kettlebell Swings x3, Pull-ups x3, Wall Balls',  '2026-02-01', '2026-05-01'),
(1, 6, 'Muscle Gain',     'Shoulder Press x4, Lat Pulldown x3, Bicep Curls x3',           '2026-03-01', '2026-09-01'),
(2, 7, 'Yoga',            'Vinyasa Flow, Meditation, Pranayama, Restorative Poses',        '2026-03-15', '2026-04-15'),
(3, 8, 'Cardio',          'Cycling 40min, Rowing 20min, Elliptical 20min',                '2026-01-10', '2026-04-10'),
(4, 9, 'Weight Loss',     'Full Body HIIT, Treadmill 45min, Core Circuit',                '2025-12-01', '2026-12-01'),
(5, 10,'Strength',        'Powerlifting: Squat, Bench, Deadlift, Overhead Press',          '2026-02-20', '2026-08-20');


-- ============================================================
-- SECTION 4: SELECT — BASIC QUERIES
-- ============================================================

-- Get all members
SELECT * FROM Members;

-- Get all active members
SELECT member_id, first_name, last_name, email, phone, join_date
FROM Members
WHERE status = 'Active';

-- Get all trainers ordered by experience
SELECT trainer_id, first_name, last_name, specialization, experience_yrs, salary
FROM Trainers
ORDER BY experience_yrs DESC;

-- Get membership plans sorted by price
SELECT plan_name, duration_months, price, shift
FROM MembershipPlans
ORDER BY price ASC;

-- Get today's attendance
SELECT a.attendance_id, m.first_name, m.last_name, a.check_in, a.check_out
FROM Attendance a
JOIN Members m ON a.member_id = m.member_id
WHERE a.att_date = CURDATE();

-- Get all payments
SELECT p.payment_id, m.first_name, m.last_name, p.amount, p.payment_date, p.payment_method, p.status
FROM Payments p
JOIN Members m ON p.member_id = m.member_id
ORDER BY p.payment_date DESC;


-- ============================================================
-- SECTION 5: JOIN QUERIES
-- ============================================================

-- INNER JOIN: Members with their enrollment + plan details
SELECT
    m.member_id,
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    mp.plan_name,
    mp.price,
    mp.shift,
    e.start_date,
    e.end_date,
    e.status AS enrollment_status
FROM Members m
INNER JOIN Enrollments e   ON m.member_id = e.member_id
INNER JOIN MembershipPlans mp ON e.plan_id = mp.plan_id;

-- INNER JOIN: Members with trainer and plan (full enrollment details)
SELECT
    CONCAT(m.first_name, ' ', m.last_name)  AS member_name,
    CONCAT(t.first_name, ' ', t.last_name)  AS trainer_name,
    t.specialization,
    mp.plan_name,
    e.start_date,
    e.end_date,
    e.status
FROM Enrollments e
INNER JOIN Members m        ON e.member_id  = m.member_id
INNER JOIN Trainers t       ON e.trainer_id = t.trainer_id
INNER JOIN MembershipPlans mp ON e.plan_id  = mp.plan_id
WHERE e.status = 'Active';

-- LEFT JOIN: All members and their payments (including members with no payments)
SELECT
    m.member_id,
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    IFNULL(p.amount, 0)           AS amount_paid,
    IFNULL(p.payment_method, 'N/A') AS method,
    IFNULL(p.status, 'No Payment')  AS payment_status
FROM Members m
LEFT JOIN Payments p ON m.member_id = p.member_id;

-- JOIN: Trainer with their assigned members
SELECT
    CONCAT(t.first_name, ' ', t.last_name) AS trainer_name,
    t.specialization,
    COUNT(e.enrollment_id) AS members_assigned
FROM Trainers t
LEFT JOIN Enrollments e ON t.trainer_id = e.trainer_id
GROUP BY t.trainer_id, trainer_name, t.specialization
ORDER BY members_assigned DESC;

-- JOIN: Member attendance history
SELECT
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    a.att_date,
    TIME(a.check_in)  AS check_in_time,
    TIME(a.check_out) AS check_out_time,
    TIMESTAMPDIFF(MINUTE, a.check_in, a.check_out) AS duration_minutes
FROM Attendance a
JOIN Members m ON a.member_id = m.member_id
ORDER BY a.att_date DESC, check_in_time;

-- JOIN: Workout plans with trainer and member info
SELECT
    wp.workout_id,
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    CONCAT(t.first_name, ' ', t.last_name) AS trainer_name,
    wp.goal,
    wp.start_date,
    wp.end_date
FROM WorkoutPlans wp
JOIN Members  m ON wp.member_id  = m.member_id
JOIN Trainers t ON wp.trainer_id = t.trainer_id;


-- ============================================================
-- SECTION 6: SUBQUERIES
-- ============================================================

-- Members enrolled in the most expensive plan
SELECT first_name, last_name, email
FROM Members
WHERE member_id IN (
    SELECT member_id FROM Enrollments
    WHERE plan_id = (SELECT plan_id FROM MembershipPlans ORDER BY price DESC LIMIT 1)
);

-- Members who have never attended the gym
SELECT first_name, last_name, email, phone
FROM Members
WHERE member_id NOT IN (
    SELECT DISTINCT member_id FROM Attendance
);

-- Trainers with salary above average
SELECT first_name, last_name, specialization, salary
FROM Trainers
WHERE salary > (SELECT AVG(salary) FROM Trainers);

-- Members with active enrollment whose plan ends within next 30 days
SELECT
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    m.email,
    m.phone,
    e.end_date,
    mp.plan_name
FROM Members m
JOIN Enrollments e     ON m.member_id = e.member_id
JOIN MembershipPlans mp ON e.plan_id  = mp.plan_id
WHERE e.end_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 30 DAY)
  AND e.status = 'Active';

-- Equipment that has not been serviced in last 6 months (subquery)
SELECT name, category, condition_status, last_serviced
FROM Equipment
WHERE equipment_id IN (
    SELECT equipment_id FROM Equipment
    WHERE last_serviced < DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
    OR last_serviced IS NULL
);


-- ============================================================
-- SECTION 7: AGGREGATION QUERIES
-- ============================================================

-- Total revenue collected
SELECT SUM(amount) AS total_revenue FROM Payments WHERE status = 'Paid';

-- Monthly revenue report
SELECT
    DATE_FORMAT(payment_date, '%Y-%m') AS month,
    SUM(amount)   AS total_revenue,
    COUNT(*)      AS total_payments
FROM Payments
WHERE status = 'Paid'
GROUP BY month
ORDER BY month DESC;

-- Members per membership plan
SELECT
    mp.plan_name,
    COUNT(e.enrollment_id) AS total_enrolled,
    SUM(p.amount)          AS revenue_generated
FROM MembershipPlans mp
LEFT JOIN Enrollments e ON mp.plan_id   = e.plan_id
LEFT JOIN Payments    p ON e.enrollment_id = p.enrollment_id AND p.status = 'Paid'
GROUP BY mp.plan_id, mp.plan_name
ORDER BY total_enrolled DESC;

-- Attendance count per member (most active members)
SELECT
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    COUNT(a.attendance_id)                  AS total_visits,
    MAX(a.att_date)                         AS last_visit
FROM Members m
LEFT JOIN Attendance a ON m.member_id = a.member_id
GROUP BY m.member_id, member_name
ORDER BY total_visits DESC;

-- Average session duration per member
SELECT
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    ROUND(AVG(TIMESTAMPDIFF(MINUTE, a.check_in, a.check_out)), 0) AS avg_duration_mins
FROM Attendance a
JOIN Members m ON a.member_id = m.member_id
WHERE a.check_out IS NOT NULL
GROUP BY m.member_id, member_name
ORDER BY avg_duration_mins DESC;

-- Dashboard stats: totals grouped
SELECT
    (SELECT COUNT(*) FROM Members   WHERE status = 'Active')      AS active_members,
    (SELECT COUNT(*) FROM Trainers  WHERE status = 'Active')      AS active_trainers,
    (SELECT COUNT(*) FROM Enrollments WHERE status = 'Active')    AS active_enrollments,
    (SELECT SUM(amount) FROM Payments WHERE status = 'Paid')      AS total_revenue,
    (SELECT COUNT(*) FROM Attendance WHERE att_date = CURDATE())  AS todays_attendance;


-- ============================================================
-- SECTION 8: INDEXES
-- ============================================================

-- Index for fast member lookup by email
CREATE INDEX idx_member_email ON Members(email);

-- Index for attendance queries by date
CREATE INDEX idx_attendance_date ON Attendance(att_date);

-- Index for payment queries by date
CREATE INDEX idx_payment_date ON Payments(payment_date);

-- Index for enrollment status queries
CREATE INDEX idx_enrollment_status ON Enrollments(status);

-- Composite index for member attendance
CREATE INDEX idx_att_member_date ON Attendance(member_id, att_date);


-- ============================================================
-- SECTION 9: VIEWS
-- ============================================================

-- View: Active member enrollment details
CREATE OR REPLACE VIEW vw_active_enrollments AS
SELECT
    e.enrollment_id,
    CONCAT(m.first_name, ' ', m.last_name) AS member_name,
    m.email,
    m.phone,
    mp.plan_name,
    mp.price,
    CONCAT(t.first_name, ' ', t.last_name) AS trainer_name,
    e.start_date,
    e.end_date,
    DATEDIFF(e.end_date, CURDATE())         AS days_remaining
FROM Enrollments e
JOIN Members        m  ON e.member_id  = m.member_id
JOIN MembershipPlans mp ON e.plan_id   = mp.plan_id
LEFT JOIN Trainers  t  ON e.trainer_id = t.trainer_id
WHERE e.status = 'Active';

-- Use the view
SELECT * FROM vw_active_enrollments;

-- View: Revenue summary by plan
CREATE OR REPLACE VIEW vw_revenue_by_plan AS
SELECT
    mp.plan_name,
    COUNT(DISTINCT e.enrollment_id) AS enrollments,
    SUM(p.amount)                   AS total_revenue
FROM MembershipPlans mp
LEFT JOIN Enrollments e ON mp.plan_id     = e.plan_id
LEFT JOIN Payments    p ON e.enrollment_id = p.enrollment_id AND p.status = 'Paid'
GROUP BY mp.plan_id, mp.plan_name;

SELECT * FROM vw_revenue_by_plan;


-- ============================================================
-- SECTION 10: STORED PROCEDURES
-- ============================================================

DELIMITER $$

-- Procedure: Get all enrollments for a specific member
CREATE PROCEDURE GetMemberEnrollments(IN p_member_id INT)
BEGIN
    SELECT
        e.enrollment_id,
        mp.plan_name,
        mp.price,
        CONCAT(t.first_name, ' ', t.last_name) AS trainer_name,
        e.start_date,
        e.end_date,
        e.status
    FROM Enrollments e
    JOIN MembershipPlans mp ON e.plan_id   = mp.plan_id
    LEFT JOIN Trainers t    ON e.trainer_id = t.trainer_id
    WHERE e.member_id = p_member_id;
END$$

-- Procedure: Record member attendance (check-in)
CREATE PROCEDURE CheckInMember(IN p_member_id INT)
BEGIN
    INSERT INTO Attendance (member_id, check_in, att_date)
    VALUES (p_member_id, NOW(), CURDATE());
    SELECT LAST_INSERT_ID() AS attendance_id;
END$$

-- Procedure: Get monthly revenue report
CREATE PROCEDURE MonthlyRevenueReport(IN p_year INT)
BEGIN
    SELECT
        MONTH(payment_date)                AS month_num,
        MONTHNAME(payment_date)            AS month_name,
        COUNT(payment_id)                  AS total_payments,
        SUM(amount)                        AS total_revenue
    FROM Payments
    WHERE YEAR(payment_date) = p_year AND status = 'Paid'
    GROUP BY MONTH(payment_date), MONTHNAME(payment_date)
    ORDER BY month_num;
END$$

DELIMITER ;

-- Call stored procedures
CALL GetMemberEnrollments(1);
CALL MonthlyRevenueReport(2026);


-- ============================================================
-- SECTION 11: TRIGGERS
-- ============================================================

DELIMITER $$

-- Trigger: After enrollment is inserted, auto-update member status to 'Active'
CREATE TRIGGER trg_after_enrollment_insert
AFTER INSERT ON Enrollments
FOR EACH ROW
BEGIN
    UPDATE Members
    SET status = 'Active'
    WHERE member_id = NEW.member_id;
END$$

-- Trigger: When enrollment expires, set member status accordingly
CREATE TRIGGER trg_after_enrollment_update
AFTER UPDATE ON Enrollments
FOR EACH ROW
BEGIN
    IF NEW.status = 'Expired' THEN
        UPDATE Members SET status = 'Inactive' WHERE member_id = NEW.member_id;
    END IF;
END$$

-- Trigger: Log when payment status changes (audit table)
CREATE TABLE IF NOT EXISTS PaymentAuditLog (
    log_id       INT AUTO_INCREMENT PRIMARY KEY,
    payment_id   INT,
    old_status   VARCHAR(20),
    new_status   VARCHAR(20),
    changed_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_payment_status_change
AFTER UPDATE ON Payments
FOR EACH ROW
BEGIN
    IF OLD.status <> NEW.status THEN
        INSERT INTO PaymentAuditLog (payment_id, old_status, new_status)
        VALUES (OLD.payment_id, OLD.status, NEW.status);
    END IF;
END$$

DELIMITER ;


-- ============================================================
-- SECTION 12: UPDATE & DELETE QUERIES
-- ============================================================

-- Update a member's phone number
UPDATE Members SET phone = '9111111111' WHERE member_id = 1;

-- Update equipment condition after servicing
UPDATE Equipment
SET condition_status = 'Good', last_serviced = CURDATE()
WHERE equipment_id = 10;

-- Mark expired enrollments
UPDATE Enrollments
SET status = 'Expired'
WHERE end_date < CURDATE() AND status = 'Active';

-- Delete a cancelled enrollment
DELETE FROM Enrollments WHERE status = 'Cancelled' AND member_id = 3;

-- Soft-delete: mark member as inactive
UPDATE Members SET status = 'Inactive' WHERE member_id = 3;


-- ============================================================
-- END OF queries.sql
-- ============================================================
