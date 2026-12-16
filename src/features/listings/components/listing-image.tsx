import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import { theme } from "@styles/theme";
import type { Listing } from "../types";

type ListingImageProps = {
  image: Listing["images"][number] | undefined;
  placeholderLabel: string;
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
  /** true for the default radius, or a CSS radius. */
  rounded?: boolean | string;
};

// Listing photo, or a neutral placeholder until photos are migrated.
export function ListingImage({
  image,
  placeholderLabel,
  aspectRatio = "4 / 3",
  priority,
  sizes = "(max-width: 768px) 100vw, 400px",
  rounded,
}: ListingImageProps) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio,
        bgcolor: theme.colors.imagePlaceholder,
        overflow: "hidden",
        borderRadius:
          typeof rounded === "string" ? rounded : rounded ? theme.borderRadius.sm : 0,
      }}
    >
      {image ? (
        <Image
          src={image.url}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover" }}
        />
      ) : (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            color: "#6B6B6B",
          }}
        >
          <PhotoCameraOutlinedIcon aria-hidden />
          <Typography variant="body2">{placeholderLabel}</Typography>
        </Box>
      )}
    </Box>
  );
}
