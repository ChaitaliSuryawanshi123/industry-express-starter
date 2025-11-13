// middlewares/error.middleware.js
import logger from '../utils/logger.js';

export default (err, req, res, next) => {
  // You can add error classification here (Operational vs Programmer)
  logger.error('Unhandled error', { message: err.message, stack: err.stack });

  const status = err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production' && status === 500
    ? 'Internal Server Error'
    : err.message || 'Something went wrong';

  return res.status(status).json({
    success: false,
    error: {
      message,
      details: err.details || null,
    },
  });
};
