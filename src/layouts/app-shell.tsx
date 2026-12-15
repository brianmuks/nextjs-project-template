import Box from "@mui/material/Box";
import { SiteFooter } from "@components/site/site-footer";
import { SiteHeader } from "@components/site/site-header";
import { WhatsAppFab } from "@components/site/whatsapp-fab";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <Box component="main" id="main" sx={{ minHeight: "60vh" }}>
        {children}
      </Box>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
