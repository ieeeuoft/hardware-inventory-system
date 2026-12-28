-- DropIndex
DROP INDEX "Category_slug_key";

-- AlterTable
ALTER TABLE "Category" DROP COLUMN "slug";

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");
