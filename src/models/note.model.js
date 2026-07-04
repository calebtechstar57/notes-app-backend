import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 120,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      trim: true,
      maxlength: 5000,
    },
    category: {
      type: String,
      enum: ["work", "project", "ideas", "recipes", "essay", "general", ,],
      default: "general",
    },

    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
