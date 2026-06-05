const { randomUUID } = require('crypto');
const pool = require('../database');
const NotFoundError = require('../exceptions/NotFoundError');

class DocumentsService {
  async addDocument({ user_id, name, file_path, file_type }) {
    const id = randomUUID();
    const result = await pool.query(
      'INSERT INTO documents (id, user_id, name, file_path, file_type) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [id, user_id, name, file_path, file_type || null]
    );
    return result.rows[0];
  }

  async getDocuments() {
    const result = await pool.query('SELECT * FROM documents ORDER BY created_at DESC');
    return result.rows;
  }

  async getDocumentById(documentId) {
    const result = await pool.query('SELECT * FROM documents WHERE id = $1', [documentId]);
    if (result.rows.length === 0) throw new NotFoundError('Document not found');
    return result.rows[0];
  }

  async deleteDocument(documentId) {
    const result = await pool.query('DELETE FROM documents WHERE id = $1 RETURNING id', [documentId]);
    if (result.rows.length === 0) throw new NotFoundError('Document not found');
  }
}

module.exports = new DocumentsService();