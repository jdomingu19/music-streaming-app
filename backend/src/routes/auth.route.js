// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ auth.route.js

// ?
import { Router } from "express";
import { authCallback } from "../controllers/auth.controller.js";

// ?
const router = Router();

// ?
router.post("/callback", authCallback);

// ?
export default router;
