/*
  Warnings:

  - You are about to drop the column `role` on the `Tutor` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `student` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Tutor" DROP COLUMN "role";

-- AlterTable
ALTER TABLE "student" DROP COLUMN "role";

-- DropEnum
DROP TYPE "ROLE";
