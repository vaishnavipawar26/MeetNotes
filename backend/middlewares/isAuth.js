
import jwt from "jsonwebtoken";

export const isAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "token not found" });
    }

    const decodeToken = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decodeToken.userId; // ⭐ THIS LINE

    next();
  } catch (error) {
    return res.status(401).json({ message: "invalid or expired token" });
  }
};
