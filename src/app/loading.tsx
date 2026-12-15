import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

export default function Loading() {
  return (
    <Box
      role="status"
      aria-label="Loading"
      sx={{ display: "grid", placeItems: "center", minHeight: "50vh" }}
    >
      <CircularProgress />
    </Box>
  );
}
