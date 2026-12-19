"use client";

import { useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { appLinks } from "@config/app-links";
import { adminLinks } from "../nav";
import { postTypes, type AdminPost, type PostType, type PublishStatus } from "../types";
import { AdminPageHeader, Panel, StatusPill, formatAdminDateTime } from "./admin-ui";
import { EditorSection, PhotoPicker, slugify, useSaveNotice } from "./editor-parts";
import { postTypeLabel } from "./posts-list";

const WORDS_PER_MINUTE = 200;

export function PostEditor({ post }: { post?: AdminPost }) {
  const isNew = !post;
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [type, setType] = useState<PostType>(post?.type ?? "story");
  const [status, setStatus] = useState<PublishStatus>(post?.status ?? "draft");
  const [body, setBody] = useState(post?.body.join("\n\n") ?? "");
  const { notify, notice } = useSaveNotice();
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));

  return (
    <Box
      component="form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        notify("Looks good. Saving switches on once the database is connected.");
      }}
    >
      <Link
        component={NextLink}
        href={adminLinks.posts}
        underline="hover"
        color="text.secondary"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: 14, mb: 1.5 }}
      >
        <ArrowBackIcon sx={{ fontSize: 16 }} aria-hidden /> Stories & news
      </Link>
      <AdminPageHeader
        title={isNew ? "New post" : post.title}
        description={isNew ? "Write a story or a news item for the website." : `Last updated ${formatAdminDateTime(post.updatedAt)}`}
      />

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1fr) 320px" }, alignItems: "start" }}>
        <Stack spacing={2}>
          <EditorSection title="Content">
            <TextField
              label="Headline"
              required
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (!slugTouched) setSlug(slugify(event.target.value));
              }}
            />
            <TextField
              label="Web address"
              value={slug}
              onChange={(event) => {
                setSlugTouched(true);
                setSlug(slugify(event.target.value));
              }}
              slotProps={{ input: { startAdornment: <InputAdornment position="start">/stories/</InputAdornment> } }}
            />
            <TextField
              label="Excerpt"
              defaultValue={post?.excerpt}
              multiline
              minRows={2}
              helperText="Shown on story cards and in share previews"
              slotProps={{ htmlInput: { maxLength: 200 } }}
            />
            <TextField
              label="Article"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              multiline
              minRows={12}
              helperText={`Leave a blank line between paragraphs · ${words} words · about ${minutes} min read`}
            />
          </EditorSection>
          <EditorSection title="Cover photo">
            <PhotoPicker single initial={post?.coverImage ? [post.coverImage] : []} />
          </EditorSection>
        </Stack>

        <Stack spacing={2} sx={{ position: { lg: "sticky" }, top: { lg: 24 } }}>
          <Panel>
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: 17 }}>
                Publishing
              </Typography>
              <StatusPill status={status} />
            </Stack>
            <Stack spacing={2}>
              <TextField select fullWidth label="Type" value={type} onChange={(event) => setType(event.target.value as PostType)}>
                {postTypes.map((value) => (
                  <MenuItem key={value} value={value}>
                    {postTypeLabel[value]}
                  </MenuItem>
                ))}
              </TextField>
              <TextField fullWidth label="Category" defaultValue={post?.category} placeholder="e.g. Buying guide, Events" />
              <TextField select fullWidth label="Status" value={status} onChange={(event) => setStatus(event.target.value as PublishStatus)}
              helperText={status === "published" ? "Live on the website" : "Only admins can see it"}
            >
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="published">Published</MenuItem>
              </TextField>
              <Button type="submit" variant="contained" size="large" fullWidth>
                {status === "published" ? "Save and publish" : "Save draft"}
              </Button>
              {!isNew && post.status === "published" && (
                <Button
                  component={NextLink}
                  href={appLinks.story(post.slug)}
                  target="_blank"
                  variant="outlined"
                  color="inherit"
                  fullWidth
                  endIcon={<NorthEastIcon sx={{ fontSize: 16 }} />}
                >
                  View on website
                </Button>
              )}
            </Stack>
          </Panel>
        </Stack>
      </Box>
      {notice}
    </Box>
  );
}
