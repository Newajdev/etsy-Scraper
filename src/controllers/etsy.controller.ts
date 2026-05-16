import { Request, Response } from "express";
import { scrapeEtsy } from "../services/etsy.scraper.js";



export const scrapeProducts = async (req: Request, res: Response) => {
  try {
    const keyword = (req.query.keyword as string) || "40oz tumbler";

    const data = await scrapeEtsy(keyword);

    return res.status(200).json({
      success: true,
      keyword,
      ...data,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
