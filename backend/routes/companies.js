const express = require('express');
const { getCompanies, createCompany, updateCompany } = require('../controllers/companiesController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, getCompanies);
router.post('/', authenticateToken, authorizeRole(['admin', 'consultor']), createCompany);
router.put('/:id', authenticateToken, authorizeRole(['admin', 'consultor']), updateCompany);

module.exports = router;