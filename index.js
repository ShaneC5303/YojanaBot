/**
 * Simple in-memory rate limiter (no external dependency)
 * Limits each IP to 100 requests per 15 minutes
 */
const requestMap = new Map();

const rateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 100;

  if (!requestMap.has(ip)) {
    requestMap.set(ip, { count: 1, start: now });
    return next();
  }

  const record = requestMap.get(ip);

  if (now - record.start > windowMs) {
    // Reset window
    requestMap.set(ip, { count: 1, start: now });
    return next();
  }

  if (record.count >= maxRequests) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  }

  record.count++;
  next();
};

/**
 * Simple request logger
 */
const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
};

module.exports = { rateLimiter, requestLogger };
