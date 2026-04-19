const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT t.*, COUNT(e.enrollment_id) AS members_assigned
      FROM Trainers t
      LEFT JOIN Enrollments e ON t.trainer_id = e.trainer_id AND e.status = 'Active'
      GROUP BY t.trainer_id
      ORDER BY t.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Trainers WHERE trainer_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Trainer not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { first_name, last_name, email, phone, specialization, experience_yrs, salary } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO Trainers (first_name, last_name, email, phone, specialization, experience_yrs, salary)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, email, phone, specialization, experience_yrs, salary]
    );
    res.status(201).json({ id: result.insertId, message: 'Trainer created' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { first_name, last_name, email, phone, specialization, experience_yrs, salary, status } = req.body;
  try {
    await pool.query(
      `UPDATE Trainers SET first_name=?, last_name=?, email=?, phone=?, specialization=?, experience_yrs=?, salary=?, status=?
       WHERE trainer_id=?`,
      [first_name, last_name, email, phone, specialization, experience_yrs, salary, status, req.params.id]
    );
    res.json({ message: 'Trainer updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Trainers WHERE trainer_id = ?', [req.params.id]);
    res.json({ message: 'Trainer deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, getById, create, update, remove };
