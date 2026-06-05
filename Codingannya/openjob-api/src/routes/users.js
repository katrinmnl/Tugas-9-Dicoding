const express = require('express');
const router = express.Router();

const usersService = require('../services/UsersService');
const validate = require('../middleware/validateMiddleware');
const { registerSchema } = require('../validators/schemas');

router.post('/', validate(registerSchema), async (req, res, next) => {
  try {
    const user = await usersService.addUser(req.body);
    return res.status(201).json({
      status: 'success',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        bio: user.bio,
        skills: user.skills,
        experience: user.experience,
        created_at: user.created_at,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
