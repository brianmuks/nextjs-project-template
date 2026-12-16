"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { subscribeNewsletter, type NewsletterFormState } from "../actions/subscribe-newsletter";

const initialState: NewsletterFormState = { status: "idle" };

export function NewsletterForm() {
  const { t } = useAppTranslation();
  const [state, formAction, pending] = useActionState(subscribeNewsletter, initialState);

  if (state.status === "success") {
    return (
      <Typography role="status" sx={{ flex: "1 1 420px", fontWeight: 600 }}>
        {t("newsletter.success")}
      </Typography>
    );
  }

  const error = state.status === "error" ? state.error : undefined;

  return (
    <Box
      component="form"
      action={formAction}
      noValidate
      aria-label={t("newsletter.formLabel")}
      sx={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 1 }}
    >
      <Box
        component="input"
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        sx={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
      />
      <Box component="label" htmlFor="newsletter-email" sx={{ fontSize: 14, fontWeight: 600 }}>
        {t("newsletter.email")}
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 0.75,
          p: 0.75,
          bgcolor: "background.paper",
          border: 1,
          borderColor: error ? "error.main" : "divider",
          borderRadius: 999,
          "&:focus-within": { borderColor: "text.primary" },
        }}
      >
        <Box
          component="input"
          key={state.status === "error" ? state.email : "fresh"}
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.status === "error" ? state.email : ""}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : "newsletter-hint"}
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: 48,
            border: 0,
            px: 2,
            font: `400 16px ${theme.typography.body}`,
            bgcolor: "transparent",
            outline: "none",
          }}
        />
        <Button type="submit" variant="contained" disabled={pending} sx={{ minHeight: 48, px: 2.75, fontWeight: 700 }}>
          {pending ? t("newsletter.submitting") : t("newsletter.submit")}
        </Button>
      </Box>
      {error ? (
        <Typography id="newsletter-error" role="alert" sx={{ color: "error.main", fontSize: 13 }}>
          {error}
        </Typography>
      ) : (
        <Typography id="newsletter-hint" sx={{ color: "text.secondary", fontSize: 13 }}>
          {t("newsletter.description")}
        </Typography>
      )}
    </Box>
  );
}
