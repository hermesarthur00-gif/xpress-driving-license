-- CreateTable
CREATE TABLE "ContactSettings" (
    "id" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "whatsapp" TEXT,
    "email" TEXT NOT NULL DEFAULT 'contact@xpressdrivinglicense.com',
    "tiktok" TEXT,
    "facebook" TEXT,
    "instagram" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContactSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ContactSettings_locale_key" ON "ContactSettings"("locale");

-- CreateIndex
CREATE INDEX "ContactSettings_locale_idx" ON "ContactSettings"("locale");
