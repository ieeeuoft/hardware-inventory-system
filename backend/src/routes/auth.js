const express = require('express');
const { authenticateAndGenerateTokenController } = require('../controllers/auth');

const router = express.Router();

router.post('/tokens', authenticateAndGenerateTokenController);
router.all('/tokens', (_request, response) => {
  return response.status(405).json({ error: 'Method Not Allowed' });
});

module.exports = router;
