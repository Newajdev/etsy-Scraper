import express, { Router } from "express";

import cors from "cors";

import "./cron/cleanup.cron.js"

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/etsy", Router);

app.get("/", (_, res) => {
  res.send("Etsy SEO Scraper Running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
