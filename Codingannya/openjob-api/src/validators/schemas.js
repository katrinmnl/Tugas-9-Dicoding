const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('applicant', 'recruiter', 'user').default('applicant'),
  bio: Joi.string().optional().allow(''),
  skills: Joi.string().optional().allow(''),
  experience: Joi.string().optional().allow(''),
}).unknown(true);

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const companySchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().optional().allow(''),
  industry: Joi.string().optional().allow(''),
  location: Joi.string().required(),
  website: Joi.string().optional().allow(''),
});

const categorySchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().optional().allow(''),
});

const jobSchema = Joi.object({
  company_id: Joi.string().required(),
  category_id: Joi.string().optional().allow(''),
  title: Joi.string().required(),
  description: Joi.string().optional().allow(''),
  requirements: Joi.string().optional().allow(''),
  location: Joi.string().optional().allow(''),
  salary_min: Joi.number().optional(),
  salary_max: Joi.number().optional(),
  job_type: Joi.string().optional().allow(''),
  status: Joi.string().optional().allow(''),

  experience_level: Joi.string().optional().allow(''),
  location_type: Joi.string().optional().allow(''),
  location_city: Joi.string().optional().allow(''),
  is_salary_visible: Joi.boolean().optional(),
}).unknown(true);

const applicationSchema = Joi.object({
  job_id: Joi.string().required(),
  cover_letter: Joi.string().optional().allow(''),
});

const applicationStatusSchema = Joi.object({
  status: Joi.string().valid('pending', 'reviewed', 'accepted', 'rejected').required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  companySchema,
  categorySchema,
  jobSchema,
  applicationSchema,
  applicationStatusSchema,
  refreshTokenSchema,
};