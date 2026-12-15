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
import {
  submitInquiry,
  type InquiryFormState,
} from "../actions/submit-inquiry";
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

export function InquiryForm({ listingSlug, defaultInterest = "buying" }: InquiryFormProps) {
  const { t } = useAppTranslation();
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : undefined;
  // Remount inputs with the echoed values after a failed submit.
  const formKey = values ? JSON.stringify(values) : "fresh";

  if (state.status === "success") {
    return (
      <Alert severity="success" role="status" sx={{ borderRadius: 2 }}>
        {state.name
          ? t("inquiry.success", { name: state.name.split(" ")[0] })
          : t("inquiry.successGeneric")}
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
      <TextField
        name="name"
        label={t("inquiry.name")}
        autoComplete="name"
        defaultValue={values?.name}
        error={Boolean(errors.name)}
        helperText={errors.name?.[0]}
        required
      />
      <TextField
        name="email"
        type="email"
        label={t("inquiry.email")}
        autoComplete="email"
        defaultValue={values?.email}
        error={Boolean(errors.email)}
        helperText={errors.email?.[0]}
      />
      <TextField
        name="whatsapp"
        type="tel"
        label={t("inquiry.whatsapp")}
        autoComplete="tel"
        placeholder="097 123 4567"
        defaultValue={values?.whatsapp}
        error={Boolean(errors.whatsapp)}
        helperText={errors.whatsapp?.[0] ?? t("inquiry.whatsappHint")}
        required
      />
      <TextField
        select
        name="interest"
        label={t("inquiry.interest")}
        defaultValue={values?.interest ?? defaultInterest}
        error={Boolean(errors.interest)}
        helperText={errors.interest?.[0]}
        slotProps={{ select: { native: true } }}
      >
        {inquiryInterests.map((interest) => (
          <option key={interest} value={interest}>
            {t(interestLabels[interest])}
          </option>
        ))}
      </TextField>
      <TextField
        name="message"
        label={t("inquiry.message")}
        placeholder={
          listingSlug
            ? t("inquiry.listingMessagePlaceholder")
            : t("inquiry.messagePlaceholder")
        }
        defaultValue={values?.message}
        error={Boolean(errors.message)}
        helperText={errors.message?.[0]}
        multiline
        minRows={4}
        sx={{ gridColumn: "1 / -1" }}
      />
      <FormControlLabel
        sx={{ gridColumn: "1 / -1", alignItems: "flex-start", color: theme.colors.textSubtle }}
        control={
          <Checkbox
            name="whatsappOptIn"
            defaultChecked={values?.whatsappOptIn ?? true}
            sx={{ pt: 0.25 }}
          />
        }
        label={t("inquiry.optIn")}
      />
      <Button
        type="submit"
        color="secondary"
        variant="contained"
        size="large"
        disabled={pending}
        sx={{ gridColumn: "1 / -1", fontWeight: 700 }}
      >
        {pending ? t("inquiry.submitting") : t("inquiry.submit")}
      </Button>
    </Box>
  );
}
