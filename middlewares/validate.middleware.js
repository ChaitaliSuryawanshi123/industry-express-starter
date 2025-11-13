// middlewares/validate.middleware.js
export default (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], { abortEarly: false, stripUnknown: true });
    if (error) {
      const err = new Error('Validation failed');
      err.statusCode = 400;
      err.details = error.details.map(d => ({ message: d.message, path: d.path }));
      return next(err);
    }
    // replace with validated value
    req[property] = value;
    next();
  };
};
