import { fetchArticle } from "../controllers/wiki.controller.js";
import { shortRateLimiter, dailyRateLimiter } from "../utils/rate.limiting.js";
import express from "express";
const router = express.Router();

router.get("/article", shortRateLimiter, dailyRateLimiter, fetchArticle);

export default router;
