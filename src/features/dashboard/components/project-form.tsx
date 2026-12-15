"use client";

import { useActionState } from "react";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppButton } from "@components/ui/button";
import { useAppTranslation } from "@hooks/use-app-translation";
import {
  createProject,
  type CreateProjectState,
} from "../actions/create-project";

const initialState: CreateProjectState = { status: "idle" };

export function ProjectForm() {
  const { t } = useAppTranslation();
  const [state, formAction, pending] = useActionState(
    createProject,
    initialState,
  );
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : undefined;

  return (
    <Stack component="form" action={formAction} spacing={2} noValidate>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
        {t("projectFormTitle")}
      </Typography>
      <TextField
        // key remounts the input so the echoed value is shown after a reset.
        key={`projectName-${values?.projectName ?? ""}`}
        name="projectName"
        defaultValue={values?.projectName}
        label={t("projectNameLabel")}
        error={Boolean(errors.projectName)}
        helperText={errors.projectName?.[0]}
        required
      />
      <TextField
        key={`ownerEmail-${values?.ownerEmail ?? ""}`}
        name="ownerEmail"
        defaultValue={values?.ownerEmail}
        type="email"
        label={t("ownerEmailLabel")}
        error={Boolean(errors.ownerEmail)}
        helperText={errors.ownerEmail?.[0]}
        required
      />
      <AppButton type="submit" disabled={pending} sx={{ alignSelf: "flex-start" }}>
        {pending ? t("submitting") : t("submit")}
      </AppButton>
      {state.status === "success" && (
        <Typography color="success.main" role="status">
          {t("projectCreated", { name: state.projectName })}
        </Typography>
      )}
    </Stack>
  );
}
