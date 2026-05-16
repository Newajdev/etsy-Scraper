import { Router } from "express";
import { scrapeProducts } from "../controllers/etsy.controller.js";



const router = Router();

router.get("/scrape", scrapeProducts);

export default router;
