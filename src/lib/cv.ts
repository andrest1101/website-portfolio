import { statSync } from "node:fs";
import path from "node:path";

import { profile } from "@content/en/profile";

const SAFE_PDF_FILE_NAME = /^[a-z0-9][a-z0-9._-]*\.pdf$/i;

/**
 * Resolve the configured CV file inside public/cv/, rejecting path traversal
 * or non-PDF names.
 */
export function getCvFilePath(): string | null {
  const fileName = profile.cv.fileName;

  if (!SAFE_PDF_FILE_NAME.test(fileName) || path.basename(fileName) !== fileName) {
    return null;
  }

  return path.join(process.cwd(), "public", "cv", fileName);
}

/** True only when a non-empty CV PDF exists in public/cv/. */
export function isCvAvailable(): boolean {
  const filePath = getCvFilePath();

  if (!filePath) {
    return false;
  }

  try {
    const stats = statSync(filePath);
    return stats.isFile() && stats.size > 0;
  } catch {
    return false;
  }
}
