import express from "express";
import {
  getMe,
  login,
  logout,
  signUp,
} from "../controllers/auth.controller.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);
router.post("/logout", auth, logout);
router.get("/me", auth, getMe);

export default router;
