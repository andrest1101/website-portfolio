import type { Certificate } from "@/types/content";

/**
 * Verified certificates only.
 *
 * Add an entry once the certificate is confirmed and its image is available:
 * {
 *   id: "certificate-slug",
 *   title: "Certificate title",
 *   issuer: "Issuing organization",
 *   issueDate: "YYYY-MM",
 *   credentialUrl: "https://...",
 *   category: "Category",
 *   image: { src: "/certificates/certificate-slug.webp", alt: "Certificate title issued by ..." },
 * }
 */
export const certificates: Certificate[] = [];
