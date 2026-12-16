import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  /** Heading level; the visual size stays the same. */
  component?: "h1" | "h2";
  action?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  component = "h2",
  action,
}: SectionHeadingProps) {
  return (
    <Stack
      direction="row"
      sx={{
        flexWrap: "wrap",
        gap: 2,
        alignItems: "flex-end",
        justifyContent: "space-between",
        mb: 3.5,
      }}
    >
      <Stack spacing={0.75} sx={{ maxWidth: 620 }}>
        {eyebrow && (
          <Typography variant="overline" color="text.secondary" component="p">
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h2"
          component={component}
          sx={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
        >
          {title}
        </Typography>
      </Stack>
      {action}
    </Stack>
  );
}
