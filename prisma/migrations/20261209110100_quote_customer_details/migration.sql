ALTER TABLE "Customer" ADD COLUMN "companyName" TEXT;
ALTER TABLE "Customer" ADD COLUMN "address" TEXT;
ALTER TABLE "Quote" ADD COLUMN "requestNotes" TEXT;
ALTER TABLE "Quote" ADD COLUMN "adminNotes" TEXT;
ALTER TABLE "Quote" ADD COLUMN "followUpAt" TIMESTAMP(3);
ALTER TABLE "Quote" ADD COLUMN "lastContactedAt" TIMESTAMP(3);
ALTER TABLE "Quote" ALTER COLUMN "status" SET DEFAULT 'REQUESTED';
CREATE TABLE "QuoteNote" (
  "id" TEXT NOT NULL,
  "quoteId" TEXT NOT NULL,
  "adminId" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "QuoteNote_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "QuoteNote_quoteId_createdAt_idx" ON "QuoteNote"("quoteId", "createdAt");
ALTER TABLE "QuoteNote" ADD CONSTRAINT "QuoteNote_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "QuoteNote" ADD CONSTRAINT "QuoteNote_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
