import winston from 'winston'; //main logging library
import DailyRotateFile from 'winston-daily-rotate-file'; //plugin that creates a new log file every day (e.g., app-2025-11-13.log)

const consoleTransport = new winston.transports.Console({
  format: winston.format.combine(winston.format.colorize(), winston.format.simple()),
});
//Logs will be printed on your terminal/console
//Colored output (green, yellow, red based on log level)
//Simple format (no JSON formatting)

const fileTransport = new DailyRotateFile({
  filename: 'logs/app-%DATE%.log', //Saves logs in /logs/app-2025-11-13.log
  datePattern: 'YYYY-MM-DD', //Each day creates a new log file
  zippedArchive: true, //Compresses old logs (saves disk space)
  maxSize: '20m', //If one file reaches 20 MB, it creates a new one (app-2025-11-13-1.log)
  maxFiles: '14d', //Keeps logs only for 14 days, deletes older log files automatically
});

const logger = winston.createLogger({
  level: 'info', //logger will record error, warn , info
  format: winston.format.combine(
    winston.format.timestamp(), //adds date to logs
    winston.format.json() //logs in json format
  ),
  transports: [consoleTransport, fileTransport], //log to console and files in logs folder
});

const stream = { write: (msg) => logger.info(msg.trim())}; 
/*creates an object named stream that contains a write function.
Whenever something writes to this stream, it will:
take the incoming message msg
remove unwanted spaces/newlines using trim()
send it to logger.info()*/

export default logger;
/*
This exports the logger as the default export from the file.
So you can import it like this:
import logger from './logger.js';
You don’t need curly braces when importing default exports.
*/

export {stream};

/*

This exports the stream object as a named export.

You import it using:

import { stream } from './logger.js';
 */