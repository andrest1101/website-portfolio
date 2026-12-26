/**
 * Builds a Google Drive "view" link from a file id.
 *
 * The format mirrors the owner's link files under `public/images/.../README.md`
 * so the site and the documentation point at the same Drive URLs. Drive shows
 * its own download action on that page; the raw URL is kept instead of a
 * direct-download variant that Drive may warn about or block.
 */
export function driveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`;
}
