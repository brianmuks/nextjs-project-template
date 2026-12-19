"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import { ButtonLink } from "@components/ui/button-link";
import { theme } from "@styles/theme";
import { adminLinks } from "../nav";
import { adminInquiries, adminListings, adminPosts, adminStats } from "../sample-data";
import { AdminPageHeader, Panel, StatusPill, formatAdminDateTime } from "./admin-ui";

const interestLabel = { buying: "Buy", renting: "Rent", selling: "Sell or let", valuation: "Valuation" } as const;

export function AdminDashboard() {
  const published = adminListings.filter((listing) => listing.status === "published").length;
  const drafts =
    adminListings.filter((listing) => listing.status === "draft").length +
    adminPosts.filter((post) => post.status === "draft").length;
  const newInquiries = adminInquiries.filter((inquiry) => inquiry.status === "new").length;
  const needsPhotos = adminListings.filter((listing) => listing.images.length === 0);

  const stats = [
    { label: "Live properties", value: published, href: adminLinks.properties },
    { label: "Drafts", value: drafts, href: adminLinks.properties },
    { label: "New inquiries", value: newInquiries, href: adminLinks.inquiries, accent: true },
    { label: "Newsletter subscribers", value: adminStats.subscribers },
  ];

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Here's what's happening on fairworldzambia.com."
        actions={
          <>
            <ButtonLink href={adminLinks.newProperty} startIcon={<AddIcon />}>
              New property
            </ButtonLink>
            <ButtonLink href={adminLinks.newPost} variant="outlined" color="inherit" startIcon={<AddIcon />}>
              New story
            </ButtonLink>
          </>
        }
      />

      <Box
        component="dl"
        sx={{ m: 0, display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", lg: "repeat(4, minmax(0, 1fr))" }, gap: 2, mb: 3 }}
      >
        {stats.map((stat) => (
          <Panel key={stat.label} sx={{ p: { xs: 2, md: 2.5 } }}>
            <Box component="dt" sx={{ fontSize: 14, color: "text.secondary" }}>
              {stat.label}
            </Box>
            <Box
              component="dd"
              sx={{ m: 0, mt: 1, fontFamily: theme.typography.heading, fontWeight: 800, fontSize: { xs: 32, md: 40 }, lineHeight: 1, color: stat.accent ? theme.colors.accent : "text.primary" }}
            >
              {stat.value}
            </Box>
          </Panel>
        ))}
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "1.6fr 1fr" }, gap: 2 }}>
        <Panel>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 2 }}>
            <Typography component="h2" sx={{ fontWeight: 700, fontSize: 18 }}>
              Latest inquiries
            </Typography>
            <Link component={NextLink} href={adminLinks.inquiries} underline="hover" sx={{ fontSize: 14, color: "text.secondary" }}>
              View all
            </Link>
          </Stack>
          <Stack component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {adminInquiries.slice(0, 4).map((inquiry) => (
              <Box
                component="li"
                key={inquiry.id}
                sx={{ display: "flex", gap: 2, alignItems: "flex-start", py: 1.75, borderTop: `1px solid ${theme.colors.border}` }}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" sx={{ gap: 1, alignItems: "center", flexWrap: "wrap" }}>
                    <Typography sx={{ fontWeight: 600 }}>{inquiry.name}</Typography>
                    <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                      {interestLabel[inquiry.interest]} · {formatAdminDateTime(inquiry.createdAt)}
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.25, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {inquiry.message}
                  </Typography>
                </Box>
                <StatusPill status={inquiry.status} />
              </Box>
            ))}
          </Stack>
        </Panel>

        <Panel>
          <Typography component="h2" sx={{ fontWeight: 700, fontSize: 18, mb: 0.5 }}>
            Needs photos
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mb: 1.5 }}>
            Listings with photos get far more inquiries.
          </Typography>
          <Stack component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {needsPhotos.slice(0, 5).map((listing) => (
              <Box component="li" key={listing.id} sx={{ py: 1.25, borderTop: `1px solid ${theme.colors.border}` }}>
                <Link component={NextLink} href={adminLinks.property(listing.id)} underline="hover" color="text.primary" sx={{ fontWeight: 500, fontSize: 15 }}>
                  {listing.title}
                </Link>
                <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                  {listing.area}, {listing.city}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Panel>
      </Box>
    </>
  );
}
