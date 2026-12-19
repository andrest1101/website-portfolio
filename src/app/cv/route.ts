import { readFile } from "node:fs/promises";
import path from "node:path";

import { getCvFilePath } from "@/lib/cv";

function cvNotFoundResponse(): Response {
  return new Response("CV is not available yet. / CV belum tersedia.\n", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

/**
 * Serve the configured CV PDF as an attachment. The file is validated and read
 * from public/cv/ only when it exists; otherwise respond with 404 so no broken
 * download is ever exposed.
 */
export async function GET(): Promise<Response> {
  const filePath = getCvFilePath();

  if (!filePath) {
    return cvNotFoundResponse();
  }

  try {
    const file = await readFile(filePath);

    if (file.byteLength === 0) {
      return cvNotFoundResponse();
    }

    const fileName = path.basename(filePath);

    return new Response(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": String(file.byteLength),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return cvNotFoundResponse();
  }
}
