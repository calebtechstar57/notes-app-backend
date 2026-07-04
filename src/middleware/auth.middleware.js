import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

async function auth(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById({ _id: decoded.userId }).select(
      "-password",
    );

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }
    if (decoded.tokenVersion !== user.tokenVersion) {
      return res.status(401).json({
        message: "Token revoked",
      });
    }

    req.user = user;

    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

export default auth;
