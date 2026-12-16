"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";
import Typography from "@mui/material/Typography";
import { useAppTranslation } from "@hooks/use-app-translation";
import {
  subscribeNewsletter,
  type NewsletterFormState,
} from "../actions/subscribe-newsletter";

const initialState: NewsletterFormState = { status: "idle" };

export function NewsletterForm() {
  const { t } = useAppTranslation();
  const [state, formAction, pending] = useActionState(subscribeNewsletter, initialState);

  if (state.status === "success") {
    return (
      <Typography role="status" sx={{ fontWeight: 600 }}>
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
      sx={{ flex: "1 1 380px", display: "flex", flexWrap: "wrap", gap: 1.25 }}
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
      <Box
        component="label"
        sx={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 0.75, fontSize: 13, color: "text.secondary" }}
      >
        {t("newsletter.email")}
        <InputBase
          key={state.status === "error" ? state.email : "fresh"}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.status === "error" ? state.email : ""}
          required
          inputProps={{
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? "newsletter-error" : undefined,
          }}
          sx={{ bgcolor: "common.white", border: 1, borderColor: "divider", borderRadius: 999, px: 2.25, minHeight: 52, fontSize: 15 }}
        />
      </Box>
      <Button
        type="submit"
        color="secondary"
        variant="contained"
        disabled={pending}
        sx={{ alignSelf: "flex-end", minHeight: 52, px: 3.5, fontWeight: 700 }}
      >
        {pending ? t("newsletter.submitting") : t("newsletter.submit")}
      </Button>
      {error && (
        <Typography id="newsletter-error" role="alert" sx={{ width: "100%", color: "error.main", fontSize: 14 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
