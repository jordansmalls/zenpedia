import rateLimit from "express-rate-limit";

/**
 * @desc Short term rate limiter, preventing users from identical IP addresses from
 * making egregious calls to the API. Limits users to 10 requests every minute.
 */
export const shortRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Rate limit exceeded. Please try again shortly.",
        code: "RATE_LIMIT_EXCEEDED",
    },
});

/**
 * @desc Limits each IP address to a maximum of 100 requests per 24 hours.
 * This long term throttle is primarily designed to manage costs and prevent
 * resource exhaustion on free hosting environments.
 */
export const dailyRateLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Max usage reached. You can use the tool again tomorrow.",
        code: "RATE_LIMIT_EXCEEDED",
    },
});
