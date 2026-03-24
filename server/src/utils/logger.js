import winston from 'winston';

const { combine, timestamp, printf, colorize } = winston.format;

// Custom log format
const logFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}]: ${message}`;
});

// Create logger
const logger = winston.createLogger({
  level: 'info',
  format: combine(timestamp(), logFormat),
  transports: [
    // Console log
    new winston.transports.Console({
      format: combine(colorize(), timestamp(), logFormat),
    }),

    // Error log file
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),

    // All logs file
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

export default logger;
