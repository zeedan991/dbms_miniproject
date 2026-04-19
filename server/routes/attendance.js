const router = require('express').Router();
const c = require('../controllers/attendanceController');
router.get('/',           c.getAll);
router.post('/checkin',   c.checkIn);
router.put('/checkout/:id', c.checkOut);
router.delete('/:id',     c.remove);
module.exports = router;
