-- CreateTable
CREATE TABLE "Listing" (
    "id" SERIAL NOT NULL,
    "keyword" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "generatedTitle" TEXT,
    "shopName" TEXT,
    "price" TEXT,
    "reviewText" TEXT,
    "listingUrl" TEXT,
    "scrapedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);
