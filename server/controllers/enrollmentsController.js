const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT e.*,
             CONCAT(m.first_name,' ',m.last_name) AS member_name,
             m.email AS member_email,
             mp.plan_name, mp.price,
             CONCAT(t.first_name,' ',t.last_name) AS trainer_name
      FROM Enrollments e
      JOIN Members m          ON e.member_id  = m.member_id
      JOIN MembershipPlans mp ON e.plan_id    = mp.plan_id
      LEFT JOIN Trainers t    ON e.trainer_id = t.trainer_id
      ORDER BY e.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { member_id, plan_id, trainer_id, start_date, end_date } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO Enrollments (member_id, plan_id, trainer_id, start_date, end_date) VALUES (?, ?, ?, ?, ?)',
      [member_id, plan_id, trainer_id || null, start_date, end_date]
    );
    res.status(201).json({ id: result.insertId, message: 'Enrollment created' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { status } = req.body;
  try {
    await pool.query('UPDATE Enrollments SET status=? WHERE enrollment_id=?', [status, req.params.id]);
    res.json({ message: 'Enrollment updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Enrollments WHERE enrollment_id = ?', [req.params.id]);
    res.json({ message: 'Enrollment deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
