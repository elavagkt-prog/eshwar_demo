import { rateLimit } from "express-rate-limit";
const aiRateLimiter = rateLimit({
    //Time Limit: 1 min
    windowMs: 1* 60 * 1000,
    //Allow only 5 requests
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many AI requests. Please try few minutes later"
    }
});
export default aiRateLimiter;