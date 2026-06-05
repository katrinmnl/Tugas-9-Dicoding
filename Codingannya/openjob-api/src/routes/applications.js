const express = require('express');
const router = express.Router();
const applicationsService = require('../services/ApplicationsService');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { applicationSchema, applicationStatusSchema } = require('../validators/schemas');

router.post('/', authMiddleware, validate(applicationSchema), async (req, res, next) => {
  try {
    const application = await applicationsService.addApplication({ ...req.body, user_id: req.user.id });
    return res.status(201).json({ status: 'success', data: { application } });
  } catch (err) { next(err); }
});

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const applications = await applicationsService.getApplications();
    return res.status(200).json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/user/:userId', authMiddleware, async (req, res, next) => {
  try {
    const applications = await applicationsService.getApplicationsByUser(req.params.userId);
    return res.status(200).json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/job/:jobId', authMiddleware, async (req, res, next) => {
  try {
    const applications = await applicationsService.getApplicationsByJob(req.params.jobId);
    return res.status(200).json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const application = await applicationsService.getApplicationById(req.params.id);
    return res.status(200).json({ status: 'success', data: { application } });
  } catch (err) { next(err); }
});

router.put('/:id', authMiddleware, validate(applicationStatusSchema), async (req, res, next) => {
  try {
    const application = await applicationsService.updateApplicationStatus(req.params.id, req.body.status);
    return res.status(200).json({ status: 'success', data: { application } });
  } catch (err) { next(err); }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    await applicationsService.deleteApplication(req.params.id);
    return res.status(200).json({ status: 'success', message: 'Application deleted' });
  } catch (err) { next(err); }
});

module.exports = router;