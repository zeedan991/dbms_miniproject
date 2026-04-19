-- =============================================================
--  ADDITIONAL MOCK DATA — GymPro
--  Run this AFTER queries.sql to add more sample records
-- =============================================================
USE gym_management;

-- ============================================================
-- MORE MEMBERS (10 more → total 20)
-- ============================================================
INSERT INTO Members (first_name, last_name, email, phone, dob, gender, address) VALUES
('Aryan',    'Mehta',    'aryan.mehta@email.com',    '9100000011', '2001-02-10', 'Male',   'Bandra, Mumbai'),
('Kavya',    'Reddy',    'kavya.reddy@email.com',    '9100000012', '2000-09-18', 'Female', 'Koregaon Park, Pune'),
('Nikhil',   'Jain',     'nikhil.jain@email.com',    '9100000013', '1999-04-22', 'Male',   'Juhu, Mumbai'),
('Prachi',   'Modi',     'prachi.modi@email.com',    '9100000014', '2003-07-31', 'Female', 'Shivaji Nagar, Pune'),
('Farhan',   'Sheikh',   'farhan.sheikh@email.com',  '9100000015', '1998-01-05', 'Male',   'Andheri, Mumbai'),
('Snehal',   'Pawar',    'snehal.pawar@email.com',   '9100000016', '2002-11-19', 'Female', 'Viman Nagar, Pune'),
('Tushar',   'Bansal',   'tushar.bansal@email.com',  '9100000017', '2000-03-27', 'Male',   'Kalyan, Mumbai'),
('Riddhi',   'Shah',     'riddhi.shah@email.com',    '9100000018', '2001-06-14', 'Female', 'Wakad, Pune'),
('Omkar',    'Kulkarni', 'omkar.k@email.com',        '9100000019', '1997-12-09', 'Male',   'Dadar, Mumbai'),
('Manasi',   'Deshmukh', 'manasi.d@email.com',       '9100000020', '2003-08-23', 'Female', 'Hadapsar, Pune');

-- ============================================================
-- MORE TRAINERS (3 more → total 8)
-- ============================================================
INSERT INTO Trainers (first_name, last_name, email, phone, specialization, experience_yrs, salary) VALUES
('Ravi',    'Kumar',   'ravi.kumar@gym.com',   '9876543215', 'Powerlifting',       8,  42000.00),
('Anita',   'Dubey',   'anita.dubey@gym.com',  '9876543216', 'Aerobics & Zumba',   5,  30000.00),
('Karthik', 'Menon',   'karthik.menon@gym.com','9876543217', 'Martial Arts & MMA', 9,  45000.00);

-- ============================================================
-- MORE ENROLLMENTS (new members)
-- ============================================================
INSERT INTO Enrollments (member_id, plan_id, trainer_id, start_date, end_date, status) VALUES
(11, 3, 6, '2026-03-01', '2026-09-01', 'Active'),
(12, 2, 7, '2026-04-01', '2026-07-01', 'Active'),
(13, 4, 8, '2026-01-15', '2027-01-15', 'Active'),
(14, 1, 6, '2026-04-10', '2026-05-10', 'Active'),
(15, 3, 7, '2026-03-20', '2026-09-20', 'Active'),
(16, 2, 8, '2026-02-15', '2026-05-15', 'Active'),
(17, 4, 6, '2026-01-01', '2027-01-01', 'Active'),
(18, 1, 7, '2026-04-05', '2026-05-05', 'Active'),
(19, 3, 8, '2026-02-01', '2026-08-01', 'Active'),
(20, 2, 6, '2026-03-10', '2026-06-10', 'Active');

-- ============================================================
-- MORE PAYMENTS
-- ============================================================
INSERT INTO Payments (member_id, enrollment_id, amount, payment_date, payment_method, status) VALUES
(11, 11, 4499.00, '2026-03-01', 'UPI',          'Paid'),
(12, 12, 2499.00, '2026-04-01', 'Cash',         'Paid'),
(13, 13, 7999.00, '2026-01-15', 'Card',         'Paid'),
(14, 14,  999.00, '2026-04-10', 'UPI',          'Paid'),
(15, 15, 4499.00, '2026-03-20', 'Cash',         'Paid'),
(16, 16, 2499.00, '2026-02-15', 'Bank Transfer','Paid'),
(17, 17, 7999.00, '2026-01-01', 'Card',         'Paid'),
(18, 18,  999.00, '2026-04-05', 'UPI',          'Paid'),
(19, 19, 4499.00, '2026-02-01', 'Cash',         'Paid'),
(20, 20, 2499.00, '2026-03-10', 'Card',         'Paid');

-- ============================================================
-- MORE ATTENDANCE (spread across days)
-- ============================================================
INSERT INTO Attendance (member_id, check_in, check_out, att_date) VALUES
-- Today
(11, '2026-04-19 06:00:00', '2026-04-19 07:30:00', '2026-04-19'),
(12, '2026-04-19 07:30:00', '2026-04-19 09:00:00', '2026-04-19'),
(13, '2026-04-19 17:00:00', '2026-04-19 19:00:00', '2026-04-19'),
(14, '2026-04-19 06:30:00', '2026-04-19 08:00:00', '2026-04-19'),
-- Yesterday
(15, '2026-04-18 06:00:00', '2026-04-18 07:45:00', '2026-04-18'),
(16, '2026-04-18 08:00:00', '2026-04-18 09:30:00', '2026-04-18'),
(17, '2026-04-18 17:30:00', '2026-04-18 19:00:00', '2026-04-18'),
(18, '2026-04-18 06:15:00', '2026-04-18 07:45:00', '2026-04-18'),
-- 2 days ago
(19, '2026-04-17 07:00:00', '2026-04-17 08:30:00', '2026-04-17'),
(20, '2026-04-17 17:00:00', '2026-04-17 18:45:00', '2026-04-17'),
(11, '2026-04-17 06:30:00', '2026-04-17 08:00:00', '2026-04-17'),
(12, '2026-04-17 07:00:00', '2026-04-17 09:00:00', '2026-04-17'),
-- 3 days ago
(13, '2026-04-16 06:00:00', '2026-04-16 07:30:00', '2026-04-16'),
(14, '2026-04-16 08:30:00', '2026-04-16 10:00:00', '2026-04-16'),
(15, '2026-04-16 17:00:00', '2026-04-16 18:30:00', '2026-04-16');

-- ============================================================
-- MORE EQUIPMENT (5 more → total 15)
-- ============================================================
INSERT INTO Equipment (name, category, purchase_date, condition_status, last_serviced) VALUES
('Pull-up Bar',       'Strength',        '2023-08-10', 'Excellent', '2026-02-15'),
('Battle Ropes',      'Functional',      '2024-02-01', 'Good',      '2026-03-01'),
('Foam Roller Set',   'Flexibility',     '2023-11-20', 'Good',      '2026-01-20'),
('Punching Bag',      'Functional',      '2022-07-15', 'Fair',      '2025-09-10'),
('Resistance Bands',  'Flexibility',     '2024-01-10', 'Excellent', '2026-04-01');

-- ============================================================
-- MORE WORKOUT PLANS (new trainers × new members)
-- ============================================================
INSERT INTO WorkoutPlans (trainer_id, member_id, goal, exercises, start_date, end_date) VALUES
(6, 11, 'Strength',      'Powerlifting: Squat 5x5, Deadlift 5x3, Bench 4x5',           '2026-03-01', '2026-09-01'),
(7, 12, 'Cardio',        'Zumba 45min, Step Aerobics 30min, Cool Down Stretches',       '2026-04-01', '2026-07-01'),
(8, 13, 'Martial Arts',  'Shadowboxing, Kickboxing Combos, Sparring Drills, Core Work', '2026-01-15', '2027-01-15'),
(6, 14, 'Fat Loss',      'HIIT Circuit 30min, Jump Rope 15min, Treadmill 20min',        '2026-04-10', '2026-05-10'),
(7, 15, 'General Fitness','Full Body Aerobics, Core Strengthening, Balance Work',       '2026-03-20', '2026-09-20'),
(8, 16, 'Muscle Gain',   'Compound Lifts: Squat, Bench, Row, OHP x4 sets',             '2026-02-15', '2026-05-15'),
(6, 17, 'Powerlifting',  'Max Effort Squat, Deadlift, Bench + Accessory Work',          '2026-01-01', '2027-01-01'),
(7, 18, 'Flexibility',   'Yoga Flow, Deep Stretching, Pranayama, Meditation',           '2026-04-05', '2026-05-05'),
(8, 19, 'CrossFit',      'WOD: Thruster AMRAP, Box Jumps, Rope Climb, Double-Unders',  '2026-02-01', '2026-08-01'),
(6, 20, 'Weight Loss',   'Cardio Circuit, Treadmill Intervals, Core Finisher',          '2026-03-10', '2026-06-10');

-- ============================================================
-- VERIFY NEW TOTALS
-- ============================================================
SELECT 'Members'     AS tbl, COUNT(*) AS total FROM Members
UNION ALL
SELECT 'Trainers',    COUNT(*) FROM Trainers
UNION ALL
SELECT 'Enrollments', COUNT(*) FROM Enrollments
UNION ALL
SELECT 'Payments',    COUNT(*) FROM Payments
UNION ALL
SELECT 'Attendance',  COUNT(*) FROM Attendance
UNION ALL
SELECT 'Equipment',   COUNT(*) FROM Equipment
UNION ALL
SELECT 'WorkoutPlans',COUNT(*) FROM WorkoutPlans;
