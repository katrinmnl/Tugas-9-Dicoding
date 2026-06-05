const ClientError = require('../exceptions/ClientError');
const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');

class CategoriesService {
  async addCategory({ name, description }) {
  const id = randomUUID();
  try {
    const result = await pool.query(
      'INSERT INTO categories (id, name, description) VALUES ($1, $2, $3) RETURNING *',
      [id, name, description || null]
    );
    return result.rows[0];
  } catch (err) {
    if (err.code === '23505') {
      throw new ClientError('Category name already exists', 400);
    }
    throw err;
  }
}

  async getCategories() {
    const result = await pool.query('SELECT * FROM categories ORDER BY created_at DESC');
    return result.rows;
  }

  async getCategoryById(categoryId) {
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [categoryId]);
    if (result.rows.length === 0) throw new NotFoundError('Category not found');
    return result.rows[0];
  }

  async updateCategory(categoryId, { name, description }) {
    const result = await pool.query(
      'UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description || null, categoryId]
    );
    if (result.rows.length === 0) throw new NotFoundError('Category not found');
    return result.rows[0];
  }

  async deleteCategory(categoryId) {
    const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [categoryId]);
    if (result.rows.length === 0) throw new NotFoundError('Category not found');
  }
}

module.exports = new CategoriesService();