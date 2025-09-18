/*
  Warnings:

  - You are about to drop the column `segments` on the `Roulette` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Roulette" DROP COLUMN "segments",
ADD COLUMN     "title" TEXT;

-- CreateTable
CREATE TABLE "public"."Segment" (
    "id" SERIAL NOT NULL,
    "rouletteId" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "weight" INTEGER,

    CONSTRAINT "Segment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Result" ADD CONSTRAINT "Result_segmentId_fkey" FOREIGN KEY ("segmentId") REFERENCES "public"."Segment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Segment" ADD CONSTRAINT "Segment_rouletteId_fkey" FOREIGN KEY ("rouletteId") REFERENCES "public"."Roulette"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
