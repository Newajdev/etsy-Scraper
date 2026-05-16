import cron from "node-cron";
import { prisma } from "../lib/prisma.js";

cron.schedule("0 0 * * 0", async () => {
  console.log("Cleaning old listings");

  await prisma.listing.deleteMany({
    where: {
      scrapedAt: {
        lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    },
  });

  console.log("Old listings deleted");
});
