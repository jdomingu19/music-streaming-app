// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ album.model.js

// ?
import mongoose from "mongoose";

// ?
const albumSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },

    artist: { type: String, required: true },

    imageURL: { type: String, required: true },

    releaseYear: { type: String, required: true },

    tracks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Track",
      },
    ],
  },
  { timestamps: true }, // createdAt, updatedAt
);

// ?
export const Album = mongoose.model("Album", albumSchema);
