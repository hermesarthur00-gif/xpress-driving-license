-- CreateEnum
CREATE TYPE "LicenseRequestStatus" AS ENUM ('PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "LicenseRequest" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "dateOfBirth" DATE NOT NULL,
    "nationality" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "hasPreviousLicense" BOOLEAN NOT NULL DEFAULT false,
    "previousLicenseCountry" TEXT,
    "proofOfIdentityUrl" TEXT NOT NULL,
    "proofOfAddressUrl" TEXT NOT NULL,
    "photoUrl" TEXT NOT NULL,
    "status" "LicenseRequestStatus" NOT NULL DEFAULT 'PENDING',
    "adminNote" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "reviewedBy" TEXT,
    "paymentPageId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LicenseRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LicenseRequest_paymentPageId_key" ON "LicenseRequest"("paymentPageId");

-- CreateIndex
CREATE INDEX "LicenseRequest_userId_idx" ON "LicenseRequest"("userId");

-- CreateIndex
CREATE INDEX "LicenseRequest_status_idx" ON "LicenseRequest"("status");

-- CreateIndex
CREATE INDEX "LicenseRequest_createdAt_idx" ON "LicenseRequest"("createdAt");

-- AddForeignKey
ALTER TABLE "LicenseRequest" ADD CONSTRAINT "LicenseRequest_paymentPageId_fkey" FOREIGN KEY ("paymentPageId") REFERENCES "PaymentPage"("id") ON DELETE SET NULL ON UPDATE CASCADE;
