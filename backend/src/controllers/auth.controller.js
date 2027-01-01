// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ auth.controller.js

// ?
import { User } from "../models/user.model.js";

/**
 *
 * @param {*} req
 * @param {*} res
 */
export const authCallback = async (req, res) => {
  try {
    const { id, firstName, lastName, imageURL } = req.body;

    const user = await User.findOne({ clerkID: id });

    if (!user) {
      // Sign Up
      await User.create({
        clerkID: id,
        fullName: `${firstName} ${lastName}`,
        imageURL,
      });
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.log("Error in auth callback", error);
    res.status(500).json({ message: "Internal Server Error." });
  }
};
