-- Country franchise tier: add country_code to franchises + supporting indexes.
ALTER TABLE "franchises" ADD COLUMN "country_code" TEXT;

-- CreateIndex
CREATE INDEX "franchises_country_code_idx" ON "franchises"("country_code");

-- CreateIndex
CREATE INDEX "franchises_country_code_level_idx" ON "franchises"("country_code", "level");
