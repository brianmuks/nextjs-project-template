import { theme } from "@styles/theme";

// Fairworld logo mark (from the company profile): a red tile with one large
// rounded corner, holding a soft black triangle. Drawn as SVG so it stays sharp.
export const LOGO_TILE_PATH =
  "M4 0H66A34 34 0 0 1 100 34V96A4 4 0 0 1 96 100H4A4 4 0 0 1 0 96V4A4 4 0 0 1 4 0Z";
export const LOGO_TRIANGLE_POINTS = "50,27 19.5,77 80.5,77";

export function LogoMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={LOGO_TILE_PATH} fill={theme.colors.brandRed} />
      <polygon
        points={LOGO_TRIANGLE_POINTS}
        fill="#000"
        stroke="#000"
        strokeWidth={8}
        strokeLinejoin="round"
      />
    </svg>
  );
}
