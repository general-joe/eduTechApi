/*
  Warnings:

  - Added the required column `name` to the `answers` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "name" AS ENUM ('multiple_choice', 'true_false', 'fill_in_the_blank', 'short_answer', 'multiple_select_answer', 'essay');

-- AlterTable
ALTER TABLE "answers" ADD COLUMN     "name" "name" NOT NULL;
