const express = require('express');
const router = express.Router();
const usersService = require('../services/UsersService');
const applicationsService = require('../services/ApplicationsService');
const bookmarksService = require('../services/BookmarksService');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.user.id);
    return res.status(200).json({ status: 'success', data: { user } });
  } catch (err) { next(err); }
});

router.get('/applications', authMiddleware, async (req, res, next) => {
  try {
    const applications = await applicationsService.getApplicationsByUser(req.user.id);
    return res.status(200).json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/bookmarks', authMiddleware, async (req, res, next) => {
  try {
    const bookmarks = await bookmarksService.getBookmarksByUser(req.user.id);
    return res.status(200).json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
});

module.exports = router;