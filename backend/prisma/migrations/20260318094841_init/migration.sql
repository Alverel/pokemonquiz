-- CreateTable
CREATE TABLE "Result" (
    "id" SERIAL NOT NULL,
    "pseudo" TEXT NOT NULL,
    "pokemon" TEXT NOT NULL,
    "pokemonId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Result_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Result_createdAt_idx" ON "Result"("createdAt");
