const express = require('express');
const router = express.Router();

const jobsService = require('../services/JobsService');
const bookmarksService = require('../services/BookmarksService');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { jobSchema } = require('../validators/schemas');

router.get('/', async (req, res, next) => {
  try {
    const { title } = req.query;
    const companyName = req.query['company-name'];
    const jobs = await jobsService.getJobs({ title, company_name: companyName });
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/company/:companyId', async (req, res, next) => {
  try {
    const jobs = await jobsService.getJobsByCompany(req.params.companyId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/category/:categoryId', async (req, res, next) => {
  try {
    const jobs = await jobsService.getJobsByCategory(req.params.categoryId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const job = await jobsService.getJobById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: {
        id: job.id,
        company_id: job.company_id,
        category_id: job.category_id,
        title: job.title,
        description: job.description,
        requirements: job.requirements,
        location: job.location,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        job_type: job.job_type,
        status: job.status,
        created_at: job.created_at,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', authMiddleware, validate(jobSchema), async (req, res, next) => {
  try {
    const job = await jobsService.addJob(req.body);
    return res.status(201).json({
      status: 'success',
      data: {
        id: job.id,
        company_id: job.company_id,
        category_id: job.category_id,
        title: job.title,
        description: job.description,
        requirements: job.requirements,
        location: job.location,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        job_type: job.job_type,
        status: job.status,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authMiddleware, validate(jobSchema), async (req, res, next) => {
  try {
    const job = await jobsService.updateJob(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      data: {
        id: job.id,
        company_id: job.company_id,
        category_id: job.category_id,
        title: job.title,
        description: job.description,
        requirements: job.requirements,
        location: job.location,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        job_type: job.job_type,
        status: job.status,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    await jobsService.deleteJob(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Job deleted',
    });
  } catch (err) {
    next(err);
  }
});

router.post('/:jobId/bookmark', authMiddleware, async (req, res, next) => {
  try {
    const bookmark = await bookmarksService.addBookmark({
      user_id: req.user.id,
      job_id: req.params.jobId,
    });
    return res.status(201).json({
      status: 'success',
      data: { bookmark },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:jobId/bookmark/:id', authMiddleware, async (req, res, next) => {
  try {
    const bookmark = await bookmarksService.getBookmarkById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: { bookmark },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:jobId/bookmark', authMiddleware, async (req, res, next) => {
  try {
    await bookmarksService.deleteBookmarkByUserAndJob(req.user.id, req.params.jobId);
    return res.status(200).json({
      status: 'success',
      message: 'Bookmark deleted',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

