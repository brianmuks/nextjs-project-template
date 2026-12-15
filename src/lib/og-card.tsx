import { ImageResponse } from "next/og";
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
          backgroundColor: theme.colors.primary,
          color: "#FFFFFF",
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
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: 3 }}>
          FAIRWORLD
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                backgroundColor: theme.colors.accent,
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
            <div key={line} style={{ display: "flex", fontSize: 34, color: "#E0E0E0" }}>
              {line}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
