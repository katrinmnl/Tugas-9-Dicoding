const express = require('express');
const router = express.Router();
const multer = require('multer');
const documentsService = require('../services/DocumentsService');
const authMiddleware = require('../middleware/authMiddleware');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

router.get('/', async (req, res, next) => {
  try {
    const documents = await documentsService.getDocuments();
    return res.status(200).json({ status: 'success', data: { documents } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const document = await documentsService.getDocumentById(req.params.id);
    return res.status(200).json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
});

router.post('/', authMiddleware, upload.single('document'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: 'failed', message: 'No document file uploaded' });
    }
    const document = await documentsService.addDocument({
      user_id: req.user.id,
      name: req.file.originalname,
      file_path: req.file.path,
      file_type: req.file.mimetype,
    });
    return res.status(201).json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    await documentsService.deleteDocument(req.params.id);
    return res.status(200).json({ status: 'success', message: 'Document deleted' });
  } catch (err) { next(err); }
});

module.exports = router;