const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');

class CompaniesService {
  async addCompany({ user_id, name, description, industry, location, website }) {
    const id = randomUUID();
    const result = await pool.query(
      `INSERT INTO companies (id, user_id, name, description, industry, location, website)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [id, user_id, name, description || null, industry || null, location || null, website || null]
    );
    return result.rows[0];
  }

  async getCompanies() {
    const result = await pool.query('SELECT * FROM companies ORDER BY created_at DESC');
    return result.rows;
  }

  async getCompanyById(companyId) {
    const result = await pool.query('SELECT * FROM companies WHERE id = $1', [companyId]);
    if (result.rows.length === 0) throw new NotFoundError('Company not found');
    return result.rows[0];
  }

  async updateCompany(companyId, { name, description, industry, location, website }) {
    const result = await pool.query(
      `UPDATE companies SET name = $1, description = $2, industry = $3, location = $4, website = $5, updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 RETURNING *`,
      [name, description || null, industry || null, location || null, website || null, companyId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Company not found');
    return result.rows[0];
  }

  async deleteCompany(companyId) {
    const result = await pool.query('DELETE FROM companies WHERE id = $1 RETURNING id', [companyId]);
    if (result.rows.length === 0) throw new NotFoundError('Company not found');
  }
}

module.exports = new CompaniesService();