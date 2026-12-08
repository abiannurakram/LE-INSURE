-- AlterTable
ALTER TABLE "Document" ADD COLUMN     "ocrData" BYTEA,
ADD COLUMN     "ocrIv" TEXT,
ADD COLUMN     "ocrTag" TEXT;

-- CreateTable
CREATE TABLE "Dashboard" (
    "userId" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Dashboard_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "Dashboard" ADD CONSTRAINT "Dashboard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

