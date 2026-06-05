const express = require('express');
const router = express.Router();

const companiesService = require('../services/CompaniesService');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { companySchema } = require('../validators/schemas');

router.get('/', async (req, res, next) => {
  try {
    const companies = await companiesService.getCompanies();
    return res.status(200).json({
      status: 'success',
      data: { companies },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const company = await companiesService.getCompanyById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: {
        id: company.id,
        user_id: company.user_id,
        name: company.name,
        description: company.description,
        industry: company.industry,
        location: company.location,
        website: company.website,
        created_at: company.created_at,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', authMiddleware, validate(companySchema), async (req, res, next) => {
  try {
    const company = await companiesService.addCompany({
      ...req.body,
      user_id: req.user.id,
    });
    return res.status(201).json({
      status: 'success',
      data: {
        id: company.id,
        user_id: company.user_id,
        name: company.name,
        description: company.description,
        industry: company.industry,
        location: company.location,
        website: company.website,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authMiddleware, validate(companySchema), async (req, res, next) => {
  try {
    await companiesService.updateCompany(req.params.id, req.body);

    return res.status(200).json({
      status: 'success',
      message: 'Company updated',
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    await companiesService.deleteCompany(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Company deleted',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
