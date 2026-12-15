"use client";

import Fab from "@mui/material/Fab";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";

// Floating WhatsApp button. The phase 2 chat assistant will sit above it.
export function WhatsAppFab() {
  const { t } = useAppTranslation();

  return (
    <Fab
      component="a"
      href={whatsAppHref(t("whatsapp.generalMessage"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.fab")}
      color="whatsapp"
      sx={{
        position: "fixed",
        right: 20,
        bottom: 20,
        width: 60,
        height: 60,
        zIndex: "speedDial",
      }}
    >
      <WhatsAppIcon sx={{ fontSize: 32 }} />
    </Fab>
  );
}
