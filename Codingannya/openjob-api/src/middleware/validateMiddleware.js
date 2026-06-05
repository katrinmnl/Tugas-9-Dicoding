const ClientError = require('../exceptions/ClientError');

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const message = error.details.map((d) => d.message).join(', ');
    console.log('VALIDASI GAGAL:', message);
    return next(new ClientError(message, 400));
  }
  next();
};

module.exports = validate;
