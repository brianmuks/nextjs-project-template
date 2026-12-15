"use client";

import Button from "@mui/material/Button";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import { useSnackbar } from "notistack";
import { useAppTranslation } from "@hooks/use-app-translation";

// Uses the native share sheet on phones, and copies the link elsewhere.
export function ShareLink({ url, title }: { url: string; title: string }) {
  const { t } = useAppTranslation();
  const { enqueueSnackbar } = useSnackbar();

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Cancelled or unsupported: fall back to copying.
      }
    }
    await navigator.clipboard.writeText(url);
    enqueueSnackbar(t("listing.linkCopied"), { variant: "success" });
  };

  return (
    <Button variant="outlined" startIcon={<LinkOutlinedIcon />} onClick={share}>
      {t("listing.share")}
    </Button>
  );
}
