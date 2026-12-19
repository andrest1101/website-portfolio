import { ImageResponse } from "next/og";

import { profile } from "@content/en/profile";

export const alt =
  "Andre Robert Silitonga — Mechatronics Engineering Student and Software Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

/**
 * Default social preview card, generated at build time with next/og. It uses
 * only verified profile facts and the site's design tokens.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        backgroundColor: "#fafaf7",
        color: "#111113",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "2px solid #e4e4df",
          paddingBottom: "28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              backgroundColor: "#111113",
              color: "#fafaf7",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            ARS
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              letterSpacing: "5px",
              color: "#5e5e66",
            }}
          >
            IDENTITY / PORTFOLIO
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#5e5e66",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              backgroundColor: "#15803d",
            }}
          />
          {profile.location}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "76px",
            fontWeight: 700,
            letterSpacing: "-2px",
            lineHeight: 1.04,
          }}
        >
          {profile.fullName}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "31px",
            color: "#166534",
            lineHeight: 1.3,
          }}
        >
          {profile.professionalTitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "2px solid #e4e4df",
          paddingTop: "28px",
          fontSize: "22px",
          color: "#5e5e66",
        }}
      >
        <div style={{ display: "flex" }}>{profile.institution}</div>
        <div style={{ display: "flex" }}>{profile.program}</div>
      </div>
    </div>,
    size,
  );
}
