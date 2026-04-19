const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM MembershipPlans ORDER BY price ASC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM MembershipPlans WHERE plan_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Plan not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { plan_name, duration_months, price, shift, description } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO MembershipPlans (plan_name, duration_months, price, shift, description) VALUES (?, ?, ?, ?, ?)',
      [plan_name, duration_months, price, shift, description]
    );
    res.status(201).json({ id: result.insertId, message: 'Plan created' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { plan_name, duration_months, price, shift, description } = req.body;
  try {
    await pool.query(
      'UPDATE MembershipPlans SET plan_name=?, duration_months=?, price=?, shift=?, description=? WHERE plan_id=?',
      [plan_name, duration_months, price, shift, description, req.params.id]
    );
    res.json({ message: 'Plan updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM MembershipPlans WHERE plan_id = ?', [req.params.id]);
    res.json({ message: 'Plan deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, getById, create, update, remove };
