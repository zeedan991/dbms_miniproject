const pool = require('../config/db');

const getStats = async (req, res) => {
  try {
    const [[members]]     = await pool.query("SELECT COUNT(*) AS count FROM Members WHERE status='Active'");
    const [[trainers]]    = await pool.query("SELECT COUNT(*) AS count FROM Trainers WHERE status='Active'");
    const [[enrollments]] = await pool.query("SELECT COUNT(*) AS count FROM Enrollments WHERE status='Active'");
    const [[revenue]]     = await pool.query("SELECT IFNULL(SUM(amount),0) AS total FROM Payments WHERE status='Paid'");
    const [[todayAtt]]    = await pool.query("SELECT COUNT(*) AS count FROM Attendance WHERE att_date=CURDATE()");

    // Monthly revenue (last 6 months)
    const [monthlyRevenue] = await pool.query(`
      SELECT DATE_FORMAT(payment_date,'%b %Y') AS month,
             SUM(amount) AS revenue,
             DATE_FORMAT(payment_date,'%Y-%m') AS month_key
      FROM Payments
      WHERE status='Paid' AND payment_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY DATE_FORMAT(payment_date,'%Y-%m'), DATE_FORMAT(payment_date,'%b %Y')
      ORDER BY month_key ASC
    `);

    // Plan distribution
    const [planDist] = await pool.query(`
      SELECT mp.plan_name, COUNT(e.enrollment_id) AS count
      FROM MembershipPlans mp
      LEFT JOIN Enrollments e ON mp.plan_id = e.plan_id AND e.status='Active'
      GROUP BY mp.plan_id, mp.plan_name
    `);

    // Recent activity (last 5 enrollments)
    const [recent] = await pool.query(`
      SELECT CONCAT(m.first_name,' ',m.last_name) AS name,
             mp.plan_name, e.start_date, e.status
      FROM Enrollments e
      JOIN Members m ON e.member_id=m.member_id
      JOIN MembershipPlans mp ON e.plan_id=mp.plan_id
      ORDER BY e.created_at DESC LIMIT 5
    `);

    res.json({
      stats: {
        activeMembers:     members.count,
        activeTrainers:    trainers.count,
        activeEnrollments: enrollments.count,
        totalRevenue:      revenue.total,
        todayAttendance:   todayAtt.count,
      },
      monthlyRevenue,
      planDistribution: planDist,
      recentActivity:   recent,
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getStats };
