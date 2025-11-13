import logger from './logger.js';
/*This imports your custom Winston logger.
It will be used to log errors that happen outside Express, at the Node.js process level. */

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection', { reason });
});
/*This captures ANY Promise that gets rejected without a .catch()
Catches the error safely
Logs the error using Winston
Prevents the app from crashing unexpectedly
Helps in debugging issues in production*/

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception', { message: err.message, stack: err.stack });
  process.exit(1);
});

/*catches any synchronous error that is not inside a try/catch
Logs the error message
Logs the stack trace
Terminates the process with exit code 1*/