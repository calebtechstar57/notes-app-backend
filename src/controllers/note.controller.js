import Note from "../models/note.model.js";

function buildFilters({ q, category, isPublic }) {
  const filters = {};

  if (q) {
    filters.$or = [
      { title: new RegExp(q, "i") },
      { content: new RegExp(q, "i") },
    ];
  }

  if (category) {
    filters.category = category;
  }

  if (isPublic !== undefined) {
    filters.isPublic = isPublic === "true";
  }

  return filters;
}

export async function createNote(req, res, next) {
  try {
    const { title, content, category, isPublic } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const note = await Note.create({
      ownerId: req.user._id,
      title,
      content,
      category,
      isPublic,
    });

    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
}

export async function searchNotes(req, res, next) {
  try {
    const filters = buildFilters(req.query);
    const notes = await Note.find({ ownerId: req.user._id, ...filters }).sort({
      updatedAt: -1,
    });

    res.json({ notes });
  } catch (error) {
    next(error);
  }
}

export async function getNotes(req, res, next) {
  try {
    const notes = await Note.find({
      ownerId: req.user._id,
    }).sort({
      updatedAt: -1,
    });

    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
}
export async function getNoteById(req, res, next) {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      ownerId: req.user._id,
    });
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ note });
  } catch (error) {
    next(error);
  }
}

export async function updateNote(req, res, next) {
  const { title, content, category, isPublic } = req.body;

  const updates = {};

  if (title !== undefined) updates.title = title;
  if (content !== undefined) updates.content = content;
  if (category !== undefined) updates.category = category;
  if (isPublic !== undefined) updates.isPublic = isPublic;

  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user._id },
      updates,
      { new: true, runValidators: true },
    );

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ note });
  } catch (error) {
    next(error);
  }
}

export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.user._id,
    });
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    next(error);
  }
}

export async function getSummary(req, res, next) {
  try {
    const totalNotes = await Note.countDocuments({ ownerId: req.user._id });
    const lastEdited = await Note.findOne({ ownerId: req.user._id }).sort({
      updatedAt: -1,
    });

    const currentDate = new Date();

    const oneWeekAgo = new Date(currentDate);

    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const notesThisWeek = await Note.countDocuments({
      ownerId: req.user._id,
      createdAt: { $gte: oneWeekAgo },
    });

    res.json({
      totalNotes,
      lastEdited: lastEdited ? lastEdited.updatedAt : null,
      notesThisWeek,
    });
  } catch (error) {
    next(error);
  }
}
