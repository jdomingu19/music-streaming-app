// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ user.model.js

// ?
import mongoose from "mongoose";

// ?
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    imageURL: {
      type: String,
      required: true,
    },
    clerkID: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }, // createdAt, updatedAt
);

// ?
const User = mongoose.model("User", userSchema);

// ?
export default User;
