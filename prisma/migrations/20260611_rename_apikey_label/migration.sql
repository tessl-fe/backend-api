ALTER TABLE "ApiKey" RENAME COLUMN "label" TO "name";
UPDATE "ApiKey" SET "name" = 'default' WHERE "name" = '';
