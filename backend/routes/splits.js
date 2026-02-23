const express = require('express');
const router = express.Router();
const { getSplits } = require('../controllers/splitController');
const { protect } = require('../middleware/auth');

router.get('/:groupId/splits', protect, getSplits);

module.exports = router;
