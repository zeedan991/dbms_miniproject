const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.*,
             CONCAT(m.first_name,' ',m.last_name) AS member_name
      FROM Attendance a
      JOIN Members m ON a.member_id = m.member_id
      ORDER BY a.att_date DESC, a.check_in DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const checkIn = async (req, res) => {
  const { member_id } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO Attendance (member_id, check_in, att_date) VALUES (?, NOW(), CURDATE())',
      [member_id]
    );
    res.status(201).json({ id: result.insertId, message: 'Check-in recorded' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const checkOut = async (req, res) => {
  try {
    await pool.query(
      'UPDATE Attendance SET check_out = NOW() WHERE attendance_id = ? AND check_out IS NULL',
      [req.params.id]
    );
    res.json({ message: 'Check-out recorded' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM Attendance WHERE attendance_id = ?', [req.params.id]);
    res.json({ message: 'Attendance record deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, checkIn, checkOut, remove };
