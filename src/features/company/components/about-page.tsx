"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Container } from "@components/ui/container";
import { InquirySection } from "@features/landing/components/landing-page";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { company, services } from "../content";
import { ServiceCard } from "./service-card";

const sectionSx = { pt: "clamp(56px, 7vw, 96px)" } as const;
const h2Sx = { m: 0, mb: 3.5, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.02 } as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export function AboutPage() {
  const { t } = useAppTranslation();

  const statements = [
    { label: t("about.purpose"), text: company.purpose },
    { label: t("about.vision"), text: company.vision },
    { label: t("about.mission"), text: company.mission },
  ];

  return (
    <>
      <Container component="section" sx={{ pt: "clamp(40px, 6vw, 72px)" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 4vw, 56px)", alignItems: "flex-end" }}>
          <Stack spacing={2.5} sx={{ flex: "1 1 520px", minWidth: 0 }}>
            <Typography variant="overline" color="text.secondary" component="p">
              {t("about.eyebrow")}
            </Typography>
            <Typography
              variant="h1"
              sx={{ m: 0, fontSize: "clamp(40px, 5.6vw, 80px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
            >
              {t("about.title")}
              <Box component="span" sx={{ color: "secondary.main" }}>
                {t("about.titleAccent")}
              </Box>
            </Typography>
            <Typography sx={{ fontSize: "clamp(16px, 1.4vw, 18px)", color: "text.secondary", maxWidth: 640 }}>
              {company.about}
            </Typography>
          </Stack>
          <Box
            component="dl"
            sx={{
              flex: "1 1 320px",
              m: 0,
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 2,
              "& dd": { m: 0 },
            }}
          >
            {[
              { value: `${company.experienceYears}`, label: t("about.statYears") },
              { value: `${services.length}`, label: t("about.statServices") },
              { value: `${company.sectors.length}`, label: t("about.statSectors") },
              { value: "2", label: t("about.statOffices") },
            ].map((stat) => (
              <Box
                key={stat.label}
                sx={{ p: 2.5, borderRadius: theme.borderRadius.md, bgcolor: "background.paper" }}
              >
                <Box
                  component="dd"
                  sx={{ fontFamily: theme.typography.heading, fontWeight: 800, fontSize: 40, lineHeight: 1 }}
                >
                  {stat.value}
                </Box>
                <Box component="dt" sx={{ mt: 1, fontSize: 14, color: "text.secondary" }}>
                  {stat.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <Container component="section" sx={sectionSx} aria-label={t("about.statementsLabel")}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1.4fr" },
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          {statements.map((statement, index) => (
            <Stack
              key={statement.label}
              spacing={1.5}
              sx={{
                p: { xs: 3, md: 3.5 },
                borderRadius: theme.borderRadius.md,
                bgcolor: index === 2 ? theme.colors.accentTint : "background.paper",
              }}
            >
              <Typography component="h2" sx={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: theme.colors.accentDark }}>
                {statement.label}
              </Typography>
              <Typography sx={{ fontFamily: theme.typography.heading, fontSize: { xs: 20, md: 22 }, fontWeight: 600, lineHeight: 1.25 }}>
                {statement.text}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Container>

      <Container component="section" sx={sectionSx} aria-labelledby="values-title">
        <Typography id="values-title" variant="h2" sx={h2Sx}>
          {t("about.valuesTitle")}
        </Typography>
        <Box
          component="ul"
          sx={{
            m: 0,
            p: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))", lg: "repeat(6, minmax(0, 1fr))" },
            gap: { xs: 1.5, sm: 2 },
          }}
        >
          {company.values.map((value) => (
            <Box
              component="li"
              key={value.word}
              sx={{ p: 2.5, borderRadius: theme.borderRadius.md, bgcolor: "background.paper" }}
            >
              <Box
                aria-hidden
                sx={{ fontFamily: theme.typography.heading, fontWeight: 800, fontSize: 48, lineHeight: 1, color: theme.colors.accent }}
              >
                {value.letter}
              </Box>
              <Box sx={{ mt: 1, fontWeight: 600 }}>{value.word}</Box>
            </Box>
          ))}
        </Box>
      </Container>

      <Container component="section" id="services" sx={sectionSx} aria-labelledby="all-services-title">
        <Typography id="all-services-title" variant="h2" sx={h2Sx}>
          {t("about.servicesTitle")}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} showPoints />
          ))}
        </Box>
        <Typography sx={{ mt: 3, color: "text.secondary", fontSize: 15 }}>
          {t("about.sectors", { sectors: company.sectors.join(", ") })}
        </Typography>
      </Container>

      <Container component="section" sx={sectionSx} aria-labelledby="track-title">
        <Typography id="track-title" variant="h2" sx={h2Sx}>
          {t("about.trackTitle")}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          {company.trackRecord.map((item) => (
            <Stack
              key={item.title}
              spacing={1.25}
              sx={{ pt: 2.5, borderTop: `2px solid ${theme.colors.text}` }}
            >
              <Typography component="h3" sx={{ fontSize: 19, fontWeight: 700 }}>
                {item.title}
              </Typography>
              <Typography sx={{ fontSize: 15, color: "text.secondary" }}>{item.text}</Typography>
            </Stack>
          ))}
        </Box>
      </Container>

      <Container component="section" sx={sectionSx} aria-labelledby="team-title">
        <Typography id="team-title" variant="h2" sx={h2Sx}>
          {t("about.teamTitle")}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          {company.leadership.map((person) => (
            <Stack
              key={person.name}
              component="article"
              spacing={2}
              sx={{ p: { xs: 3, md: 3.5 }, borderRadius: theme.borderRadius.md, bgcolor: "background.paper" }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  bgcolor: theme.colors.chip,
                  display: "grid",
                  placeItems: "center",
                  fontFamily: theme.typography.heading,
                  fontWeight: 700,
                  fontSize: 22,
                }}
              >
                {initials(person.name)}
              </Box>
              <Box>
                <Typography component="h3" sx={{ fontSize: 20, fontWeight: 700 }}>
                  {person.name}
                </Typography>
                <Typography sx={{ fontSize: 14, color: theme.colors.accentDark, fontWeight: 600 }}>
                  {person.role}
                </Typography>
              </Box>
              <Box component="ul" sx={{ m: 0, pl: 2.25, fontSize: 14, color: "text.secondary", display: "grid", gap: 0.5 }}>
                {person.credentials.map((credential) => (
                  <li key={credential}>{credential}</li>
                ))}
              </Box>
            </Stack>
          ))}
        </Box>
      </Container>

      <InquirySection />
      <Box sx={{ pb: "clamp(56px, 7vw, 96px)" }} />
    </>
  );
}
