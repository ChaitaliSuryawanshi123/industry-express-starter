import express from 'express'; //Creates your web server (API framework)
import cors from 'cors'; //Allows cross-origin requests (frontend ↔ backend communication)
import helmet from 'helmet'; //Adds important security headers (protects against attacks)
import morgan from 'morgan'; //Logs each HTTP request (GET, POST, response time, status code)
import dotenv from 'dotenv'; //Loads environment variables from .env into process.env
dotenv.config(); //This reads your .env file and makes variables available ,You can then access them like: process.env.PORT
import { sequelize } from './models/index.js';
/*imports your Sequelize database instance that manages:DB connection ,Models,Associations,Syncing,
Migrations */
import logger, { stream } from './utils/logger.js'; /*Custom write stream from your Winston logger ,so Morgan logs get saved using Winston */

import errorMiddleware from './middlewares/error.middleware.js';
/*imports your global Express error handler.
 This middleware:
Catches errors thrown in controllers/services
Formats a JSON error response
Prevents your server from crashing
Logs errors using Winston*/

// routers
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import productRouter from './routes/product.routes.js';
import orderRouter from './routes/order.routes.js';


const app = express(); /*Creates an Express application instance.
Initializes your Express application (main API server).
Creates an object (app) which represents your entire backend API.
Everything (routes, middlewares, logging) attaches to this.*/

app.use(helmet()); /*Helmet adds protection against common attacks:
XSS
Clickjacking
MIME sniffing
Content Security issues
It sets HTTP security headers for you. */
app.use(cors()); //Allows your frontend to call your backend API.

app.use(express.json({limit: '5mb'})); //Whenever a request contains JSON, automatically parse it ,Without this line -> req.body will be undefined
app.use(express.urlencoded({ extended: true }));
/*allows Express to parse form data (URL-encoded bodies).
Example of URL-encoded form data:
name=Chaitali&role=developer */

app.use(morgan('combined', { stream }));
/*Logs every HTTP request in the Apache combined log format
Sends those logs to your custom Winston logger instead of console
Because you passed stream, Morgan calls:
stream.write(msg)
Which goes to:
logger.info(msg)
Meaning:
All HTTP access logs go into rotating log files
With timestamps
In JSON format
Saved for 14 days */

// health route
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
/*Creates a health check endpoint.
Used by:Kubernetes,Docker,Load balancers,Monitoring,systems.
To check if your server is alive. */

// api routers
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/products', productRouter);
app.use('/api/v1/orders', orderRouter);

// global error handler
app.use(errorMiddleware);

/* try connect DB on startup (non-blocking)-
immediately executed async function used to:
Connect to the PostgreSQL database,
Log connection success or failure,
Automatically sync database schema in development.
To run async code without blocking the server startup.*/
(async () => {
  try {
    await sequelize.authenticate();
    /*Attempts to connect to PostgreSQL using the credentials from .env.
Throws an error if credentials or network are wrong.
This is the “ping” test. */
    logger.info('DB connection has been established successfully.');
    // optional: run sequelize.sync({ alter: true }) in dev only
    //if (process.env.NODE_ENV === 'development') {
      //await sequelize.sync({ alter: true });
      /*In development only, update database tables to match your models.
      alter: true adjusts columns safely without dropping data.Should never be used in production. */
      //logger.info('Sequelize synced (alter).');
    //}
  } catch (err) {
    logger.error('Unable to connect to the database:', err);
  }
})();

export default app;
//Exports the Express app so that server.js can import it and start listening on a port.