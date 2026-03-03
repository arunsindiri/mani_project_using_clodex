const express = require('express');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { submitDpr, listDpr, updateStatus, summary } = require('../controllers/dprController');

const router = express.Router();

router.post('/', auth, role('supervisor'), submitDpr);
router.get('/', auth, listDpr);
router.patch('/:id/status', auth, role('manager'), updateStatus);
router.get('/summary/dashboard', auth, role('manager'), summary);

module.exports = router;
