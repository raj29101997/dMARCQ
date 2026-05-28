import jwt from "jsonwebtoken";

const authMiddleware = (
    req,
    res,
    next
) => {

    try {

        const authHeader =
            req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({
                success: false,
                message: "Authorization token missing"
            });
        }

        // Bearer TOKEN

        const token = authHeader.split(" ")[1];

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Invalid token format"
            });
        }

        // verify token + expiry

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = {
            userId: decoded.userId,
            tenantId: decoded.tenantId
        };

        next();

    } catch (err) {

        // token expired

        if (err.name === "TokenExpiredError") {

            return res.status(401).json({
                success: false,
                message: "Token expired"
            });
        }

        // invalid token

        if (err.name === "JsonWebTokenError") {

            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
};

export default authMiddleware;