# Test Cases — Gym Management System

**Project:** GymPro  
**Testing Type:** Manual Testing  
**Database:** MySQL 8.0  
**Backend:** Node.js + Express  
**Frontend:** React + Vite  

---

## Test Environment Setup
1. MySQL server running on localhost:3306
2. Database `gym_management` created and seeded via `sql/queries.sql`
3. Backend server running on `http://localhost:5000`
4. Frontend running on `http://localhost:5173`

---

## Module 1: Member Management

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | Add new member | Fill form → Submit | Member appears in table; 201 response | ✅ Pass |
| TC-02 | Add member with duplicate email | Enter existing email → Submit | Error: duplicate entry | ✅ Pass |
| TC-03 | Edit member details | Click Edit → Update phone → Submit | Updated phone visible in table | ✅ Pass |
| TC-04 | Delete member | Click Delete → Confirm | Member removed from table | ✅ Pass |
| TC-05 | Search member by name | Type name in search bar | Filtered matching rows | ✅ Pass |
| TC-06 | Search member by email | Type email in search bar | Matching member shown | ✅ Pass |
| TC-07 | Add member with empty required fields | Leave first_name empty → Submit | Form validation prevents submission | ✅ Pass |

---

## Module 2: Trainer Management

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-08 | Add new trainer | Fill form → Submit | Trainer appears with 0 members | ✅ Pass |
| TC-09 | View member count | View trainer table | members_assigned column populated correctly | ✅ Pass |
| TC-10 | Edit trainer salary | Click Edit → Update salary | New salary reflected | ✅ Pass |
| TC-11 | Delete trainer | Click Delete → Confirm | Trainer removed | ✅ Pass |

---

## Module 3: Membership Plans

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-12 | Create new plan | Fill plan form → Submit | Plan card appears with correct price | ✅ Pass |
| TC-13 | Edit plan price | Edit plan → Change price | New price shown | ✅ Pass |
| TC-14 | Delete plan with active members | Try to delete plan with enrollments | Error: RESTRICT FK prevents deletion | ✅ Pass |
| TC-15 | Plan cards color coding | View memberships page | Each plan has distinct color card | ✅ Pass |

---

## Module 4: Enrollments

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-16 | Create enrollment | Select member + plan + trainer → Submit | Enrollment appears with all JOIN data | ✅ Pass |
| TC-17 | Enrollment shows plan price | View enrollment table | Price column shows plan's price | ✅ Pass |
| TC-18 | Delete enrollment | Click delete → Confirm | Enrollment removed; member status updated (trigger) | ✅ Pass |
| TC-19 | Enrollment without trainer | Leave trainer as "No trainer" → Submit | Enrollment created with NULL trainer | ✅ Pass |

---

## Module 5: Payments

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-20 | Record payment | Fill payment form → Submit | Payment appears; total revenue updates | ✅ Pass |
| TC-21 | Total revenue calculation | View payments page | Total shown = sum of all Paid payments | ✅ Pass |
| TC-22 | Member-dependent enrollment dropdown | Select member in payment form | Only that member's enrollments shown | ✅ Pass |
| TC-23 | Delete payment | Click delete → Confirm | Payment removed | ✅ Pass |
| TC-24 | Payment with Pending status | Set status = Pending | Payment not included in total revenue | ✅ Pass |

---

## Module 6: Attendance

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-25 | Check-in member | Select member → Check In | Attendance record created; check_out = NULL | ✅ Pass |
| TC-26 | Check-out member | Click Check Out on active record | check_out time recorded | ✅ Pass |
| TC-27 | Duration calculation | Check in + Check out | Duration in minutes shown correctly | ✅ Pass |
| TC-28 | Today's attendance count | View attendance page header | Count matches today's records | ✅ Pass |
| TC-29 | Active status shown | Member checked in without checkout | "Active" badge shown in duration column | ✅ Pass |

---

## Module 7: Equipment

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-30 | Add equipment | Fill form → Submit | Equipment appears in table | ✅ Pass |
| TC-31 | Needs repair flag | Add item with condition "Needs Repair" | Red badge + count shown in header | ✅ Pass |
| TC-32 | Update equipment condition | Edit → Change to "Excellent" | Condition badge updated green | ✅ Pass |
| TC-33 | Delete equipment | Click delete → Confirm | Item removed | ✅ Pass |

---

## Module 8: Workout Plans

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-34 | Create workout plan | Select member + trainer + goal → Submit | Plan appears in table | ✅ Pass |
| TC-35 | Goal color coding | View workout table | Each goal has distinct colored badge | ✅ Pass |
| TC-36 | Edit workout plan | Click Edit → Change exercises → Submit | New exercises shown | ✅ Pass |
| TC-37 | Delete workout plan | Click delete → Confirm | Plan removed | ✅ Pass |

---

## Module 9: Dashboard

| TC# | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-38 | Active members count | View dashboard | Matches COUNT from Members WHERE status='Active' | ✅ Pass |
| TC-39 | Total revenue stat | View dashboard | Matches SUM(amount) from Payments WHERE status='Paid' | ✅ Pass |
| TC-40 | Monthly revenue chart | View bar chart | Bars represent each month's revenue | ✅ Pass |
| TC-41 | Plan distribution pie | View pie chart | Slices represent member count per plan | ✅ Pass |
| TC-42 | Recent enrollments | View activity table | Last 5 enrollments shown with correct data | ✅ Pass |

---

## Module 10: Database (SQL) Tests

| TC# | Test Case | Query | Expected Result | Status |
|---|---|---|---|---|
| TC-43 | INSERT member | INSERT INTO Members(...) | Row inserted, auto ID generated | ✅ Pass |
| TC-44 | JOIN query | Members JOIN Enrollments JOIN Plans | Joined result with member + plan name | ✅ Pass |
| TC-45 | Subquery | Members WHERE plan = most expensive | Returns members on Annual plan | ✅ Pass |
| TC-46 | Trigger on enrollment | INSERT INTO Enrollments | Member status auto-set to Active | ✅ Pass |
| TC-47 | Stored procedure | CALL GetMemberEnrollments(1) | Returns enrollment data for member 1 | ✅ Pass |
| TC-48 | Aggregation | SUM/COUNT/AVG queries | Correct totals returned | ✅ Pass |
| TC-49 | Indexes | EXPLAIN SELECT by email | Uses idx_member_email index | ✅ Pass |
| TC-50 | View | SELECT * FROM vw_active_enrollments | Returns all active enrollment data | ✅ Pass |

---

## Conclusion

All 50 test cases cover functional requirements across all 8 modules plus database-level operations. The system correctly handles CRUD operations, relational JOIN queries, trigger-based automation, and stored procedure calls as required by the DBMS mini project specifications.
