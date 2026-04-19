const pool = require('../config/db');

// GET all members
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT m.*, 
             e.status AS enrollment_status,
             mp.plan_name
      FROM Members m
      LEFT JOIN Enrollments e ON m.member_id = e.member_id AND e.status = 'Active'
      LEFT JOIN MembershipPlans mp ON e.plan_id = mp.plan_id
      ORDER BY m.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// GET member by ID
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Members WHERE member_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Member not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// POST create member
const create = async (req, res) => {
  const { first_name, last_name, email, phone, dob, gender, address } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO Members (first_name, last_name, email, phone, dob, gender, address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, email, phone, dob, gender, address]
    );
    res.status(201).json({ id: result.insertId, message: 'Member created successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// PUT update member
const update = async (req, res) => {
  const { first_name, last_name, email, phone, dob, gender, address, status } = req.body;
  try {
    await pool.query(
      `UPDATE Members SET first_name=?, last_name=?, email=?, phone=?, dob=?, gender=?, address=?, status=?
       WHERE member_id=?`,
      [first_name, last_name, email, phone, dob, gender, address, status, req.params.id]
    );
    res.json({ message: 'Member updated successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// DELETE member
const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Members WHERE member_id = ?', [req.params.id]);
    res.json({ message: 'Member deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, getById, create, update, remove };
