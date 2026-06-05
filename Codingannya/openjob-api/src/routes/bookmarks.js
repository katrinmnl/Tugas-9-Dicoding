const express = require('express');
const router = express.Router();
const bookmarksService = require('../services/BookmarksService');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const bookmarks = await bookmarksService.getBookmarksByUser(req.user.id);
    return res.status(200).json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
});

module.exports = router;