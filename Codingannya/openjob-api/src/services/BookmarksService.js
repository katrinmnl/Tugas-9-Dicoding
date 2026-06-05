const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');
const ClientError = require('../exceptions/ClientError');

class BookmarksService {
  async addBookmark({ user_id, job_id }) {
    // cek sudah di-bookmark sebelumnya
    const existing = await pool.query('SELECT id FROM bookmarks WHERE user_id=$1 AND job_id=$2', [user_id, job_id]);
    if (existing.rows.length > 0) {
      throw new ClientError('Job already bookmarked');
    }
    const id = randomUUID();
    const result = await pool.query(
      'INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1,$2,$3) RETURNING *',
      [id, user_id, job_id]
    );
    return result.rows[0];
  }

  async getBookmarkById(bookmarkId) {
    const result = await pool.query(
      `SELECT b.*, j.title as job_title FROM bookmarks b
       LEFT JOIN jobs j ON b.job_id = j.id
       WHERE b.id = $1`,
      [bookmarkId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Bookmark not found');
    return result.rows[0];
  }

  async deleteBookmarkByUserAndJob(userId, jobId) {
    const result = await pool.query(
      'DELETE FROM bookmarks WHERE user_id=$1 AND job_id=$2 RETURNING id',
      [userId, jobId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Bookmark not found');
  }

  async getBookmarksByUser(userId) {
    const result = await pool.query(
      `SELECT b.*, j.title as job_title, j.location FROM bookmarks b
       LEFT JOIN jobs j ON b.job_id = j.id
       WHERE b.user_id = $1 ORDER BY b.created_at DESC`,
      [userId]
    );
    return result.rows;
  }
}

module.exports = new BookmarksService();