// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ track.route.js

// ?
import { Router } from "express";

// ?
const router = Router();

// ?
router.get("/", (_, res) => {
  res.send("Track route with GET method");
});

// ?
export default router;
