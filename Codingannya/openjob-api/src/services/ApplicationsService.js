const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');

class ApplicationsService {
  async addApplication({ user_id, job_id, cover_letter }) {
    const id = randomUUID();
    const result = await pool.query(
      'INSERT INTO applications (id, user_id, job_id, cover_letter) VALUES ($1,$2,$3,$4) RETURNING *',
      [id, user_id, job_id, cover_letter || null]
    );
    return result.rows[0];
  }

  async getApplications() {
    const result = await pool.query(
      `SELECT a.*, u.name as user_name, j.title as job_title FROM applications a
       LEFT JOIN users u ON a.user_id = u.id
       LEFT JOIN jobs j ON a.job_id = j.id
       ORDER BY a.created_at DESC`
    );
    return result.rows;
  }

  async getApplicationById(applicationId) {
    const result = await pool.query(
      `SELECT a.*, u.name as user_name, j.title as job_title FROM applications a
       LEFT JOIN users u ON a.user_id = u.id
       LEFT JOIN jobs j ON a.job_id = j.id
       WHERE a.id = $1`,
      [applicationId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Application not found');
    return result.rows[0];
  }

  async getApplicationsByUser(userId) {
    const result = await pool.query(
      `SELECT a.*, j.title as job_title FROM applications a
       LEFT JOIN jobs j ON a.job_id = j.id
       WHERE a.user_id = $1 ORDER BY a.created_at DESC`,
      [userId]
    );
    return result.rows;
  }

  async getApplicationsByJob(jobId) {
    const result = await pool.query(
      `SELECT a.*, u.name as user_name FROM applications a
       LEFT JOIN users u ON a.user_id = u.id
       WHERE a.job_id = $1 ORDER BY a.created_at DESC`,
      [jobId]
    );
    return result.rows;
  }

  async updateApplicationStatus(applicationId, status) {
    const result = await pool.query(
      'UPDATE applications SET status=$1, updated_at=CURRENT_TIMESTAMP WHERE id=$2 RETURNING *',
      [status, applicationId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Application not found');
    return result.rows[0];
  }

  async deleteApplication(applicationId) {
    const result = await pool.query('DELETE FROM applications WHERE id = $1 RETURNING id', [applicationId]);
    if (result.rows.length === 0) throw new NotFoundError('Application not found');
  }
}

module.exports = new ApplicationsService();