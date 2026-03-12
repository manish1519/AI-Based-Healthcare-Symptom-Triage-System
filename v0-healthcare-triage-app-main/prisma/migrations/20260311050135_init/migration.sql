/*
  Warnings:

  - You are about to drop the `logs` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `run_analytics` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `symptoms` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `notes` on the `visits` table. All the data in the column will be lost.
  - You are about to drop the column `severity` on the `visits` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "logs_runId_key";

-- DropIndex
DROP INDEX "symptoms_name_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "logs";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "run_analytics";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "symptoms";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_symptom_logs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "visitId" TEXT NOT NULL,
    "symptomName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "symptom_logs_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "visits" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_symptom_logs" ("id", "symptomName", "visitId") SELECT "id", "symptomName", "visitId" FROM "symptom_logs";
DROP TABLE "symptom_logs";
ALTER TABLE "new_symptom_logs" RENAME TO "symptom_logs";
CREATE TABLE "new_visits" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "patientId" TEXT NOT NULL,
    "symptoms" TEXT NOT NULL,
    "durationDays" INTEGER NOT NULL,
    "triageCategory" TEXT NOT NULL,
    "processingTime" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "visits_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "patients" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_visits" ("createdAt", "durationDays", "id", "patientId", "symptoms", "triageCategory") SELECT "createdAt", "durationDays", "id", "patientId", "symptoms", "triageCategory" FROM "visits";
DROP TABLE "visits";
ALTER TABLE "new_visits" RENAME TO "visits";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
