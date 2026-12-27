const { AuthService } = require('../services/auth');

async function authenticateAndGenerateTokenController(request, response) {
  const { email, password } = request.body;
  if (!email || !password) {
    return response.status(400).json({ error: 'Missing email or password' });
  }

  try {
    const result = await AuthService.authenticateAndGenerateToken(email, password);
    if (!result) {
      return response.status(401).json({ error: 'Unauthorized' });
    }
    return response.status(200).json({
      token: result.token,
      expiresAt: result.expiresAt,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: 'Internal Server Error' });
  }
}

module.exports = { authenticateAndGenerateTokenController };
