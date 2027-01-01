// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ message.model.js

// ?
import mongoose from "mongoose";

// ?
const messageSchema = new mongoose.Schema(
  {
    senderID: { type: String, required: true }, // -> Clerk User ID

    receiverID: { type: String, required: true }, // -> Clerk User ID

    content: { type: String, required: true }, // -> ?
  },
  { timestamps: true }, // createdAt, updatedAt
);

// ?
export const Message = mongoose.model("Message", messageSchema);
