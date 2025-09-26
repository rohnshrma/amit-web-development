import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    minlength: [3, "Title must be at least 3 characters"],
    unique: true,
    required: [true, "title is required"],
  },
  status: {
    type: String,
    enum: ["pending", "complete"],
    default: "pending",
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User ID is required"],
  },
  createAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("task", taskSchema);
