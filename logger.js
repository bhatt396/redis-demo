// Logger utility
export const logger = {
  info: (message) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
  },
  error: (message, error) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
  },
  warn: (message) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
  },
  debug: (message) => {
    if (process.env.DEBUG === "true") {
      console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
  }
};

// Error handler
export const handleError = (res, status, message, error = null) => {
  logger.error(message, error);
  res.status(status).json({
    status: "error",
    message: message,
    ...(error && { details: error.message })
  });
};

// Success handler
export const handleSuccess = (res, data, message = "Success", status = 200) => {
  res.status(status).json({
    status: "success",
    message: message,
    data: data
  });
};
