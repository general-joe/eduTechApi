-- DropIndex
DROP INDEX "types_name_key";

-- AlterTable
ALTER TABLE "types" ALTER COLUMN "description" DROP NOT NULL;
