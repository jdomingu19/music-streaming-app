// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ admin.route.js

// ?
import { Router } from "express";
import { getAdmin } from "../controllers/admin.controller.js";

// ?
const router = Router();

// ?
router.get("/", getAdmin);

// ?
export default router;
