const express = require('express');
const router = express.Router();

const categoriesService = require('../services/CategoriesService');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { categorySchema } = require('../validators/schemas');

router.get('/', async (req, res, next) => {
  try {
    const categories = await categoriesService.getCategories();
    return res.status(200).json({
      status: 'success',
      data: { categories },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const category = await categoriesService.getCategoryById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: {
        id: category.id,
        name: category.name,
        description: category.description,
        created_at: category.created_at,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', authMiddleware, validate(categorySchema), async (req, res, next) => {
  try {
    const category = await categoriesService.addCategory(req.body);
    return res.status(201).json({
      status: 'success',
      data: {
        id: category.id,
        name: category.name,
        description: category.description,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authMiddleware, validate(categorySchema), async (req, res, next) => {
  try {
    const category = await categoriesService.updateCategory(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      data: {
        id: category.id,
        name: category.name,
        description: category.description,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    await categoriesService.deleteCategory(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Category deleted',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
