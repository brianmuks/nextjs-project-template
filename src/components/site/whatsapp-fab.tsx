"use client";

import { usePathname } from "next/navigation";
import Fab from "@mui/material/Fab";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";

// Floating WhatsApp button. The phase 2 chat assistant will sit above it.
export function WhatsAppFab() {
  const { t } = useAppTranslation();
  const pathname = usePathname();

  // Property pages have their own WhatsApp bar on phones.
  const onPropertyPage = /^\/properties\/[^/]+$/.test(pathname);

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
        right: { xs: 16, sm: 20 },
        bottom: { xs: 16, sm: 20 },
        width: { xs: 54, sm: 60 },
        height: { xs: 54, sm: 60 },
        zIndex: "speedDial",
        display: onPropertyPage ? { xs: "none", md: "inline-flex" } : "inline-flex",
      }}
    >
      <WhatsAppIcon sx={{ fontSize: 32 }} />
    </Fab>
  );
}
