import ratelimit from '../config/upstash.js';

const rateLimiter = async (req, res, next) => {
    try {
        const identifier = req.ip; // Use IP address as identifier, or req.user.id if authenticated
        const { success } = await ratelimit.limit(identifier);

        if (!success) {
            return res.status(429).json({
                message: "Too many requests, please try again later.",
            });
        }

        next();
    } catch (error) {
        console.log("Rate limit error (bypassing):", error.message || error);
        // If Upstash/Redis credentials are missing or invalid, don't block requests.
        next();
    }
};

export default rateLimiter;