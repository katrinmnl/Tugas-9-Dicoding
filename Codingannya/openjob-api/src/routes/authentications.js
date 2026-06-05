const express = require('express');
const router = express.Router();
const usersService = require('../services/UsersService');
const authService = require('../services/AuthenticationsService');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { loginSchema, refreshTokenSchema } = require('../validators/schemas');

// Login
router.post('/', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const userId = await usersService.verifyUserCredential(email, password);
    const accessToken = authService.createAccessToken({ id: userId });
    const refreshToken = authService.createRefreshToken({ id: userId });
    await authService.saveRefreshToken(refreshToken);
    return res.status(200).json({ status: 'success', data: { accessToken, refreshToken } });
  } catch (err) {
    next(err);
  }
});

// Refresh token
router.put('/', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const decoded = await authService.verifyRefreshToken(refreshToken);
    const accessToken = authService.createAccessToken({ id: decoded.id });
    return res.status(200).json({ status: 'success', data: { accessToken } });
  } catch (err) {
    next(err);
  }
});

// Logout
router.delete('/', authMiddleware, async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await authService.deleteRefreshToken(refreshToken);
    return res.status(200).json({ status: 'success', message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;