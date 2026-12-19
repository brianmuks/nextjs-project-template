import { ImageResponse } from "next/og";
import { LOGO_TILE_PATH, LOGO_TRIANGLE_POINTS } from "@components/site/logo-mark";
import { theme } from "@styles/theme";

export const ogSize = { width: 1200, height: 630 };

type OgCardProps = {
  eyebrow: string;
  title: string;
  lines?: string[];
  /** Absolute URL of a photo to use as the background. */
  photoUrl?: string;
};

// Branded share-preview image (WhatsApp, Facebook, X, LinkedIn).
// Satori only supports flexbox, and every div with children needs display:flex.
export function ogCard({ eyebrow, title, lines = [], photoUrl }: OgCardProps) {
  // Light card by default; white text only when it sits on a darkened photo.
  const ink = photoUrl ? "#FFFFFF" : theme.colors.text;
  const muted = photoUrl ? "#E0E0E0" : theme.colors.textMuted;
  return new ImageResponse(
    (
      <div
        style={{
          width: ogSize.width,
          height: ogSize.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          position: "relative",
          backgroundColor: theme.colors.background,
          color: ink,
        }}
      >
        {photoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt=""
            width={ogSize.width}
            height={ogSize.height}
            style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
          />
        )}
        {photoUrl && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: ogSize.width,
              height: ogSize.height,
              backgroundImage: "linear-gradient(transparent 20%, rgba(0,0,0,0.85))",
            }}
          />
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700 }}>
          <svg width="56" height="56" viewBox="0 0 100 100">
            <path d={LOGO_TILE_PATH} fill={theme.colors.brandRed} />
            <polygon points={LOGO_TRIANGLE_POINTS} fill="#000" stroke="#000" strokeWidth="8" strokeLinejoin="round" />
          </svg>
          Fairworld
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                backgroundColor: theme.colors.accent,
                color: "#FFFFFF",
                padding: "8px 20px",
                borderRadius: 999,
                fontSize: 26,
              }}
            >
              {eyebrow}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          {lines.map((line) => (
            <div key={line} style={{ display: "flex", fontSize: 34, color: muted }}>
              {line}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
