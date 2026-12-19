"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { OutlinePillLink } from "@features/landing/components/outline-pill-link";
import { useAppTranslation } from "@hooks/use-app-translation";
import { featuredServiceIds, services } from "../content";
import { ServiceCard } from "./service-card";

const featured = featuredServiceIds.map((id) => services.find((service) => service.id === id)!);

export function ServicesSection() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ pt: "clamp(56px, 7vw, 96px)" }} aria-labelledby="services-title">
      <Stack
        direction="row"
        sx={{ flexWrap: "wrap", gap: 2, alignItems: "flex-end", justifyContent: "space-between", mb: 3.5 }}
      >
        <Stack spacing={1.5} sx={{ maxWidth: 720 }}>
          <Typography
            id="services-title"
            variant="h2"
            sx={{ m: 0, fontSize: "clamp(34px, 4.4vw, 60px)", lineHeight: 1 }}
          >
            {t("services.title")}
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 560 }}>
            {t("services.description")}
          </Typography>
        </Stack>
        <OutlinePillLink href={appLinks.services}>
          {t("services.all")}
          <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
        </OutlinePillLink>
      </Stack>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 2, sm: 2.5 },
        }}
      >
        {featured.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </Box>
    </Container>
  );
}
