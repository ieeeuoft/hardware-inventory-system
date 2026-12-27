const { expressjwt } = require('express-jwt');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_assignment';

const requireAuth = expressjwt({
  secret: JWT_SECRET,
  algorithms: ['HS256'],
  requestProperty: 'auth',
});

const requireRole = (role) => (request, response, next) => {
  if (!request.auth?.role) {
    return response.status(401).json({ error: 'Unauthorized' });
  }
  if (role && request.auth.role !== role) {
    return response.status(403).json({ error: 'Forbidden: insufficient role' });
  }
  return next();
};

module.exports = { requireAuth, requireRole, JWT_SECRET };
