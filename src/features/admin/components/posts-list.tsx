"use client";

import { useMemo, useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import { ButtonLink } from "@components/ui/button-link";
import { theme } from "@styles/theme";
import { adminLinks } from "../nav";
import { adminPosts } from "../sample-data";
import type { PostType, PublishStatus } from "../types";
import { AdminPageHeader, FilterChips, Panel, StatusPill, formatAdminDate } from "./admin-ui";

export const postTypeLabel: Record<PostType, string> = { story: "Story", news: "News" };

export function PostsList() {
  const [type, setType] = useState<"all" | PostType>("all");
  const [status, setStatus] = useState<"all" | PublishStatus>("all");

  const rows = useMemo(
    () => adminPosts.filter((post) => (type === "all" || post.type === type) && (status === "all" || post.status === status)),
    [type, status],
  );

  return (
    <>
      <AdminPageHeader
        title="Stories & news"
        description="Guides and stories for the blog, and company news."
        actions={
          <ButtonLink href={adminLinks.newPost} startIcon={<AddIcon />}>
            New post
          </ButtonLink>
        }
      />
      <Stack direction="row" sx={{ gap: 1.5, flexWrap: "wrap", mb: 2 }}>
        <FilterChips
          label="Type"
          value={type}
          onChange={setType}
          options={[
            { value: "all", label: "All" },
            { value: "story", label: "Stories" },
            { value: "news", label: "News" },
          ]}
        />
        <FilterChips
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "all", label: "Any status" },
            { value: "published", label: "Published" },
            { value: "draft", label: "Drafts" },
          ]}
        />
      </Stack>

      <Panel sx={{ p: "0 !important" }}>
        {rows.length === 0 && (
          <Typography sx={{ p: 3 }} color="text.secondary">
            No posts match these filters.
          </Typography>
        )}
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
          {rows.map((post, index) => (
            <Box
              component="li"
              key={post.slug}
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                px: { xs: 2, md: 3 },
                py: 2,
                borderTop: index ? `1px solid ${theme.colors.border}` : 0,
              }}
            >
              <Box
                aria-hidden
                sx={{ display: { xs: "none", sm: "block" }, width: 72, height: 54, flex: "0 0 72px", borderRadius: "12px", bgcolor: theme.colors.imagePlaceholder }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: post.type === "news" ? theme.colors.accentDark : "text.secondary" }}>
                  {postTypeLabel[post.type]} · {post.category}
                </Typography>
                <Link component={NextLink} href={adminLinks.post(post.slug)} underline="hover" color="text.primary" sx={{ fontWeight: 600, display: "block", mt: 0.25 }}>
                  {post.title}
                </Link>
                <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 0.25 }}>
                  Updated {formatAdminDate(post.updatedAt)} · {post.readingMinutes} min read
                </Typography>
              </Box>
              <StatusPill status={post.status} />
            </Box>
          ))}
        </Box>
      </Panel>
    </>
  );
}
