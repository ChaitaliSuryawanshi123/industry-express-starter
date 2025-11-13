// server.js
import './utils/handleUnhandled.js'; /* optional: centralize process handlers
Handles unexpected promise errors
Handles uncaught synchronous errors
Prevents your server from crashing
Logs these errors via Winston
This is an optional but recommended file in production apps.

You don’t access anything from it — simply importing it executes the error-handling setup. */
import app from './app.js'; //This imports your configured Express instance.
import logger from './utils/logger.js'; /*Imports your Winston logger.
Used to log server start, shutdown, errors, etc. */
import dotenv from 'dotenv';
dotenv.config(); //Loads .env file into process.env.

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT} (env=${process.env.NODE_ENV})`);
}); 
/*Starts Express server
Saves the server instance into server
Logs successful startup with Winston */

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close(() => {
    logger.info('Closed out remaining connections');
    process.exit(0);
  });
});

/*When your app receives SIGTERM (Termination Signal), 
e.g.:
Deployment restart (Kubernetes, PM2, Docker)
System shutting down
CI/CD redeploying server
Manual kill command
Node receives the signal.
Then it:
Logs shutdown using Winston
Stops accepting new requests (server.close())
Waits for ongoing requests to finish
Closes everything safely
Exits the process 
Without graceful shutdown:
Requests get cut abruptly
Users see errors
Database connections remain open
Memory leaks occur
Server crashes abruptly*/