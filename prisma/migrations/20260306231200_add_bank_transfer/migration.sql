-- CreateTable
CREATE TABLE "BankTransferSettings" (
    "id" TEXT NOT NULL,
    "titulaire" TEXT NOT NULL,
    "iban" TEXT NOT NULL,
    "bic" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BankTransferSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankTransferSubmission" (
    "id" TEXT NOT NULL,
    "paymentPageId" TEXT NOT NULL,
    "payerName" TEXT,
    "proofUrl" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BankTransferSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BankTransferSubmission_paymentPageId_idx" ON "BankTransferSubmission"("paymentPageId");

-- CreateIndex
CREATE INDEX "BankTransferSubmission_createdAt_idx" ON "BankTransferSubmission"("createdAt");

-- AddForeignKey
ALTER TABLE "BankTransferSubmission" ADD CONSTRAINT "BankTransferSubmission_paymentPageId_fkey" FOREIGN KEY ("paymentPageId") REFERENCES "PaymentPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
