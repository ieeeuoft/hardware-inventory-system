const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middlewares/auth');

const prisma = process.env.DATABASE_URL ? new PrismaClient() : null;

const fallbackUsers = process.env.DATABASE_URL
  ? null
  : new Map([
      [
        'admin@ieee.utoronto.ca',
        {
          id: 1,
          email: 'admin@ieee.utoronto.ca',
          password: bcrypt.hashSync('Password1!', 10),
          role: 'admin',
        },
      ],
    ]);

class AuthService {
  static async authenticateAndGenerateToken(email, password) {
    let user;
    let match;

    if (fallbackUsers) {
      user = fallbackUsers.get(email) || null;
      if (!user) return null;
      match = await bcrypt.compare(password, user.password);
    } else {
      user = await prisma.user.findUnique({ where: { email } });
      if (!user) return null;
      match = await bcrypt.compare(password, user.password);
    }

    if (!match) return null;

    const token = jwt.sign(
      { email, role: user.role, id: user.id },
      JWT_SECRET,
      { expiresIn: '30d' },
    );
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    return { token, expiresAt };
  }
}

module.exports = { AuthService };
