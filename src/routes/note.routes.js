import express from "express";
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  getSummary,
  updateNote,
  searchNotes,
} from "../controllers/note.controller.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();
router.use(auth);

router.post("/", createNote);
router.get("/search", searchNotes);
router.get("/stats/summary", getSummary);
router.get("/", getNotes);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
