"use client";

import { useActionState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { submitInquiry, type InquiryFormState } from "../actions/submit-inquiry";
import { inquiryInterests } from "../schema";

const initialState: InquiryFormState = { status: "idle" };

const interestLabels = {
  buying: "inquiry.interestBuying",
  renting: "inquiry.interestRenting",
  selling: "inquiry.interestSelling",
  valuation: "inquiry.interestValuation",
} as const;

type InquiryFormProps = {
  /** Set on a listing page so the agent knows which property it's about. */
  listingSlug?: string;
  defaultInterest?: (typeof inquiryInterests)[number];
};

const labelSx = { fontSize: 14, fontWeight: 600, color: "text.primary", mb: 0.75, display: "block" };

export function InquiryForm({ listingSlug, defaultInterest = "buying" }: InquiryFormProps) {
  const { t } = useAppTranslation();
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : undefined;
  // Remount inputs with the echoed values after a failed submit.
  const formKey = values ? JSON.stringify(values) : "fresh";
  const field = (name: string, label: React.ReactNode) => ({
    name,
    id: `inquiry-${name}`,
    label,
    fullWidth: true,
    slotProps: { inputLabel: { shrink: true, sx: labelSx, htmlFor: `inquiry-${name}` } },
    sx: {
      "& .MuiInputLabel-root": { position: "static", transform: "none" },
      "& legend": { display: "none" },
      "& fieldset": { top: 0 },
    },
  });

  if (state.status === "success") {
    return (
      <Alert severity="success" role="status" sx={{ borderRadius: theme.borderRadius.sm }}>
        {state.name ? t("inquiry.success", { name: state.name.split(" ")[0] }) : t("inquiry.successGeneric")}
      </Alert>
    );
  }

  return (
    <Box
      key={formKey}
      component="form"
      action={formAction}
      noValidate
      aria-label={t("inquiry.formLabel")}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderRadius: theme.borderRadius.md,
        p: "clamp(20px, 3vw, 32px)",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
        gap: 1.75,
      }}
    >
      {listingSlug && <input type="hidden" name="listingSlug" value={listingSlug} />}
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <Box
        component="input"
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        sx={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
      />

      <Box component="fieldset" sx={{ gridColumn: "1 / -1", border: 0, m: 0, p: 0, minWidth: 0 }}>
        <Box component="legend" sx={{ ...labelSx, p: 0 }}>
          {t("inquiry.interest")}
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {inquiryInterests.map((interest) => (
            <Box
              key={interest}
              component="label"
              sx={{
                position: "relative",
                px: 2,
                py: 1.25,
                borderRadius: 999,
                bgcolor: "#F1EDE4",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
                "&:has(input:checked)": { bgcolor: "primary.main", color: "common.white" },
                "&:has(input:focus-visible)": { outline: `2px solid ${theme.colors.accent}`, outlineOffset: 2 },
              }}
            >
              <Box
                component="input"
                type="radio"
                name="interest"
                value={interest}
                defaultChecked={(values?.interest ?? defaultInterest) === interest}
                sx={{ position: "absolute", opacity: 0, inset: 0, m: 0, cursor: "pointer" }}
              />
              {t(interestLabels[interest])}
            </Box>
          ))}
        </Box>
      </Box>

      <TextField
        {...field("name", t("inquiry.name"))}
        autoComplete="name"
        defaultValue={values?.name}
        error={Boolean(errors.name)}
        helperText={errors.name?.[0]}
        required
      />
      <TextField
        {...field("whatsapp", t("inquiry.whatsapp"))}
        type="tel"
        autoComplete="tel"
        placeholder="097 123 4567"
        defaultValue={values?.whatsapp}
        error={Boolean(errors.whatsapp)}
        helperText={errors.whatsapp?.[0] ?? t("inquiry.whatsappHint")}
        required
      />
      <TextField
        {...field("email", t("inquiry.email"))}
        type="email"
        autoComplete="email"
        defaultValue={values?.email}
        error={Boolean(errors.email)}
        helperText={errors.email?.[0]}
        sx={{ ...field("email", "").sx, gridColumn: "1 / -1" }}
      />
      <TextField
        {...field("message", t("inquiry.message"))}
        placeholder={listingSlug ? t("inquiry.listingMessagePlaceholder") : t("inquiry.messagePlaceholder")}
        defaultValue={values?.message}
        error={Boolean(errors.message)}
        helperText={errors.message?.[0]}
        multiline
        minRows={3}
        sx={{ ...field("message", "").sx, gridColumn: "1 / -1" }}
      />
      <FormControlLabel
        sx={{ gridColumn: "1 / -1", alignItems: "flex-start", color: "text.secondary", mx: 0, gap: 1 }}
        control={<Checkbox name="whatsappOptIn" defaultChecked={values?.whatsappOptIn ?? true} sx={{ p: 0 }} />}
        label={t("inquiry.optIn")}
      />
      <Button
        type="submit"
        color="secondary"
        variant="contained"
        size="large"
        disabled={pending}
        sx={{ gridColumn: "1 / -1" }}
      >
        {pending ? t("inquiry.submitting") : t("inquiry.submit")}
      </Button>
    </Box>
  );
}
