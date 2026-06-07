import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: String,
    date: String,
    location: String,
    description: String,
    image: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Event", eventSchema);