const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*,
             CONCAT(m.first_name,' ',m.last_name) AS member_name,
             mp.plan_name
      FROM Payments p
      JOIN Members m          ON p.member_id     = m.member_id
      JOIN Enrollments e      ON p.enrollment_id = e.enrollment_id
      JOIN MembershipPlans mp ON e.plan_id       = mp.plan_id
      ORDER BY p.payment_date DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { member_id, enrollment_id, amount, payment_date, payment_method, status } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO Payments (member_id, enrollment_id, amount, payment_date, payment_method, status) VALUES (?, ?, ?, ?, ?, ?)',
      [member_id, enrollment_id, amount, payment_date, payment_method, status || 'Paid']
    );
    res.status(201).json({ id: result.insertId, message: 'Payment recorded' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { status } = req.body;
  try {
    await pool.query('UPDATE Payments SET status=? WHERE payment_id=?', [status, req.params.id]);
    res.json({ message: 'Payment updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Payments WHERE payment_id = ?', [req.params.id]);
    res.json({ message: 'Payment deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
