import { root, hello, healthCheck } from "../controllers/general.controller.js";
import { shortRateLimiter } from "../utils/rate.limiting.js";
import e from "express";
const router = e.Router();

router.get("/", shortRateLimiter, root);

router.get("/hello", shortRateLimiter, hello);

router.get("/server/health", shortRateLimiter, healthCheck);

export default router;
