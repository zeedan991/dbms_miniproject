const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT wp.*,
             CONCAT(m.first_name,' ',m.last_name) AS member_name,
             CONCAT(t.first_name,' ',t.last_name) AS trainer_name
      FROM WorkoutPlans wp
      JOIN Members  m ON wp.member_id  = m.member_id
      JOIN Trainers t ON wp.trainer_id = t.trainer_id
      ORDER BY wp.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { trainer_id, member_id, goal, exercises, start_date, end_date } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO WorkoutPlans (trainer_id, member_id, goal, exercises, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)',
      [trainer_id, member_id, goal, exercises, start_date, end_date]
    );
    res.status(201).json({ id: result.insertId, message: 'Workout plan created' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { goal, exercises, start_date, end_date } = req.body;
  try {
    await pool.query(
      'UPDATE WorkoutPlans SET goal=?, exercises=?, start_date=?, end_date=? WHERE workout_id=?',
      [goal, exercises, start_date, end_date, req.params.id]
    );
    res.json({ message: 'Workout plan updated' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM WorkoutPlans WHERE workout_id = ?', [req.params.id]);
    res.json({ message: 'Workout plan deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
