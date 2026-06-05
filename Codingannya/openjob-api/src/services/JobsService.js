const ClientError = require('../exceptions/ClientError');
const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');

class JobsService {
  async addJob({ company_id, category_id, title, description, requirements, location, salary_min, salary_max, job_type, status }) {
    const id = randomUUID();
    try {
      const result = await pool.query(
        `INSERT INTO jobs (id, company_id, category_id, title, description, requirements, location, salary_min, salary_max, job_type, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
        [id, company_id, category_id || null, title, description || null, requirements || null, location || null, salary_min || null, salary_max || null, job_type || null, status || 'open']
      );
      return result.rows[0];
    } catch (err) {
      if (err.code === '23503') {
        throw new ClientError('company_id or category_id not found', 400);
      }
      throw err;
    }
  }

  async getJobs({ title, company_name } = {}) {
    let query = `
      SELECT j.*, c.name as company_name, cat.name as category_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
      WHERE 1=1
    `;
    const params = [];

    if (title) {
      params.push(`%${title}%`);
      query += ` AND j.title ILIKE $${params.length}`;
    }
    if (company_name) {
      params.push(`%${company_name}%`);
      query += ` AND c.name ILIKE $${params.length}`;
    }

    query += ' ORDER BY j.created_at DESC';
    const result = await pool.query(query, params);
    return result.rows;
  }

  async getJobById(jobId) {
    const result = await pool.query(
      `SELECT j.*, c.name as company_name, cat.name as category_name
       FROM jobs j
       LEFT JOIN companies c ON j.company_id = c.id
       LEFT JOIN categories cat ON j.category_id = cat.id
       WHERE j.id = $1`,
      [jobId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Job not found');
    return result.rows[0];
  }

  async getJobsByCompany(companyId) {
    const result = await pool.query('SELECT * FROM jobs WHERE company_id = $1 ORDER BY created_at DESC', [companyId]);
    return result.rows;
  }

  async getJobsByCategory(categoryId) {
    const result = await pool.query('SELECT * FROM jobs WHERE category_id = $1 ORDER BY created_at DESC', [categoryId]);
    return result.rows;
  }

  async updateJob(jobId, { company_id, category_id, title, description, requirements, location, salary_min, salary_max, job_type, status }) {
    const result = await pool.query(
      `UPDATE jobs SET company_id=$1, category_id=$2, title=$3, description=$4, requirements=$5, location=$6,
       salary_min=$7, salary_max=$8, job_type=$9, status=$10, updated_at=CURRENT_TIMESTAMP
       WHERE id=$11 RETURNING *`,
      [company_id, category_id || null, title, description || null, requirements || null, location || null, salary_min || null, salary_max || null, job_type || null, status || 'open', jobId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Job not found');
    return result.rows[0];
  }

  async deleteJob(jobId) {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [jobId]);
    if (result.rows.length === 0) throw new NotFoundError('Job not found');
  }
}

module.exports = new JobsService();
