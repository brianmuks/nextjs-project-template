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

  // On phones, property pages have their own WhatsApp bar and every card in
  // the property list has a WhatsApp button, which the floating one would cover.
  const hideOnPhones = pathname === "/properties" || pathname.startsWith("/properties/");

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
        display: hideOnPhones ? { xs: "none", md: "inline-flex" } : "inline-flex",
      }}
    >
      <WhatsAppIcon sx={{ fontSize: 32 }} />
    </Fab>
  );
}
