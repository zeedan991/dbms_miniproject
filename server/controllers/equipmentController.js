const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Equipment ORDER BY category, name');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { name, category, purchase_date, condition_status, last_serviced } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO Equipment (name, category, purchase_date, condition_status, last_serviced) VALUES (?, ?, ?, ?, ?)',
      [name, category, purchase_date, condition_status, last_serviced]
    );
    res.status(201).json({ id: result.insertId, message: 'Equipment added' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { name, category, purchase_date, condition_status, last_serviced } = req.body;
  try {
    await pool.query(
      'UPDATE Equipment SET name=?, category=?, purchase_date=?, condition_status=?, last_serviced=? WHERE equipment_id=?',
      [name, category, purchase_date, condition_status, last_serviced, req.params.id]
    );
    res.json({ message: 'Equipment updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Equipment WHERE equipment_id = ?', [req.params.id]);
    res.json({ message: 'Equipment deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
