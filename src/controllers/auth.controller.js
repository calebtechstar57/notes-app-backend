import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";
import { comparePassword, hashPassword } from "../utils/hash.js";

const COOKIE_NAME = process.env.COOKIE_NAME;
const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
function sendToken(res, user) {
  const token = generateToken(user);
  res.cookie(COOKIE_NAME, token, cookieOptions);
}

export async function signUp(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({ name, email, password: hashedPassword });

    sendToken(res, user);

    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    sendToken(res, user);
    res.json({ message: "Login successful" });
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res, next) {
  try {
    req.user.tokenVersion += 1;
    await req.user.save();

    res.clearCookie(COOKIE_NAME, cookieOptions);
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
}

export async function getMe(req, res, next) {
  res.json({
    user: { id: req.user._id, name: req.user.name, email: req.user.email },
  });
}
