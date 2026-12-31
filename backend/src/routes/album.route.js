// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ album.route.js

// ?
import { Router } from "express";

// ?
const router = Router();

// ?
router.get("/", (_, res) => {
  res.send("Album route with GET method");
});

// ?
export default router;
