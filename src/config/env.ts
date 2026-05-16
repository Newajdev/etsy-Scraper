import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT,
  HEADLESS: process.env.HEADLESS === "true",
  DATABASE_URL: process.env.DATABASE_URL ,
};
