/*
  Warnings:

  - The primary key for the `patients` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to alter the column `id` on the `patients` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.
  - The primary key for the `symptom_logs` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to alter the column `id` on the `symptom_logs` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.
  - You are about to alter the column `visitId` on the `symptom_logs` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.
  - The primary key for the `visits` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to alter the column `id` on the `visits` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.
  - You are about to alter the column `patientId` on the `visits` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_patients" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_patients" ("age", "createdAt", "email", "gender", "id", "name", "phone") SELECT "age", "createdAt", "email", "gender", "id", "name", "phone" FROM "patients";
DROP TABLE "patients";
ALTER TABLE "new_patients" RENAME TO "patients";
CREATE TABLE "new_symptom_logs" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "visitId" INTEGER NOT NULL,
    "symptomName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "symptom_logs_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "visits" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_symptom_logs" ("createdAt", "id", "symptomName", "visitId") SELECT "createdAt", "id", "symptomName", "visitId" FROM "symptom_logs";
DROP TABLE "symptom_logs";
ALTER TABLE "new_symptom_logs" RENAME TO "symptom_logs";
CREATE TABLE "new_visits" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "patientId" INTEGER NOT NULL,
    "symptoms" TEXT NOT NULL,
    "durationDays" INTEGER NOT NULL,
    "triageCategory" TEXT NOT NULL,
    "processingTime" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "visits_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "patients" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_visits" ("createdAt", "durationDays", "id", "patientId", "processingTime", "symptoms", "triageCategory") SELECT "createdAt", "durationDays", "id", "patientId", "processingTime", "symptoms", "triageCategory" FROM "visits";
DROP TABLE "visits";
ALTER TABLE "new_visits" RENAME TO "visits";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
