"use client";

import IconButton from "@mui/material/IconButton";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import type { Listing } from "../types";

// Round WhatsApp button that opens a chat pre-filled with the listing link.
export function WhatsAppCircle({ listing, size = 44, bright = false }: { listing: Listing; size?: number; bright?: boolean }) {
  const { t } = useAppTranslation();
  const url = new URL(appLinks.property(listing.slug), appConfig.url).toString();

  return (
    <IconButton
      component="a"
      href={whatsAppHref(t("whatsapp.listingMessage", { title: listing.title, url }))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.askAbout", { title: listing.title })}
      sx={{
        position: "relative",
        zIndex: 1,
        flex: "0 0 auto",
        width: size,
        height: size,
        bgcolor: bright ? theme.colors.whatsappBright : "whatsapp.main",
        color: "common.white",
        "&:hover": { bgcolor: "whatsapp.dark" },
      }}
    >
      <WhatsAppIcon sx={{ fontSize: size * 0.46 }} />
    </IconButton>
  );
}
