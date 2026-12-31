// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ stat.route.js

// ?
import { Router } from "express";

// ?
const router = Router();

// ?
router.get("/", (_, res) => {
  res.send("Stat route with GET method");
});

// ?
export default router;
