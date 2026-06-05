const bcrypt = require('bcrypt');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');
const ClientError = require('../exceptions/ClientError');

// Karena nanoid ESM, kita pakai crypto bawaan node saja
const { randomUUID } = require('crypto');

class UsersService {
  async addUser({ name, email, password, role = 'applicant', bio, skills, experience }) {
    // cek email sudah ada
    const checkResult = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (checkResult.rows.length > 0) {
      throw new ClientError('Email already registered', 400);
    }

    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (id, name, email, password, role, bio, skills, experience)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, name, email, role`,
      [id, name, email, hashedPassword, role, bio || null, skills || null, experience || null]
    );

    return result.rows[0];
  }

  async getUserById(userId) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      throw new NotFoundError('User not found');
  }

  const result = await pool.query(
    'SELECT id, name, email, role, bio, skills, experience, created_at FROM users WHERE id = $1',
    [userId]
    );
  if (result.rows.length === 0) {
    throw new NotFoundError('User not found');
  }
  return result.rows[0];
}

  async verifyUserCredential(email, password) {
    const result = await pool.query('SELECT id, password FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      throw new ClientError('Invalid email or password', 401);
    }

    const { id, password: hashedPassword } = result.rows[0];
    const isMatch = await bcrypt.compare(password, hashedPassword);
    if (!isMatch) {
      throw new ClientError('Invalid email or password', 401);
    }

    return id;
  }
}

module.exports = new UsersService();