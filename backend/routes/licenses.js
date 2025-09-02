const express = require('express');
const { getLicenses, createLicense, updateLicense, getDashboard } = require('../controllers/licensesController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.get('/dashboard', authenticateToken, getDashboard);
router.get('/', authenticateToken, getLicenses);
router.post('/', authenticateToken, authorizeRole(['admin', 'consultor']), createLicense);
router.put('/:id', authenticateToken, authorizeRole(['admin', 'consultor']), updateLicense);

module.exports = router;