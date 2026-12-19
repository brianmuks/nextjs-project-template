"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { theme } from "@styles/theme";
import { Panel } from "./admin-ui";

export { slugify } from "../slugify";

export function EditorSection({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <Panel>
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: 17 }}>
        {title}
      </Typography>
      {hint && <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.25 }}>{hint}</Typography>}
      <Box sx={{ mt: 2.5, display: "grid", gap: 2 }}>{children}</Box>
    </Panel>
  );
}

/** Two or three fields side by side on wider screens, stacked on phones. */
export function FieldRow({ children, columns = 2 }: { children: React.ReactNode; columns?: 2 | 3 }) {
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: `repeat(${columns}, minmax(0, 1fr))` } }}>
      {children}
    </Box>
  );
}

export function TagInput({ label, value, onChange, placeholder }: { label: string; value: string[]; onChange: (next: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const tag = draft.trim();
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setDraft("");
  };

  return (
    <Box>
      <TextField
        fullWidth
        label={label}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            add();
          }
        }}
        onBlur={add}
        helperText="Press Enter to add"
      />
      {value.length > 0 && (
        <Stack direction="row" sx={{ gap: 0.75, flexWrap: "wrap", mt: 1.25 }}>
          {value.map((tag) => (
            <Chip key={tag} label={tag} onDelete={() => onChange(value.filter((item) => item !== tag))} sx={{ bgcolor: theme.colors.chip }} />
          ))}
        </Stack>
      )}
    </Box>
  );
}

type Photo = { url: string; name: string; local: boolean };

/** Picks photos and previews them in the browser. Uploading comes with storage. */
export function PhotoPicker({ initial = [], single = false }: { initial?: { url: string; alt: string }[]; single?: boolean }) {
  const [photos, setPhotos] = useState<Photo[]>(initial.map((image) => ({ url: image.url, name: image.alt, local: false })));
  const photosRef = useRef(photos);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(
    () => () => photosRef.current.filter((photo) => photo.local).forEach((photo) => URL.revokeObjectURL(photo.url)),
    [],
  );

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({ url: URL.createObjectURL(file), name: file.name, local: true }));
    setPhotos((current) => (single ? next.slice(0, 1) : [...current, ...next]));
  };

  const remove = (photo: Photo) => {
    if (photo.local) URL.revokeObjectURL(photo.url);
    setPhotos((current) => current.filter((item) => item !== photo));
  };

  return (
    <Box>
      <Box
        component="label"
        onDragOver={(event: React.DragEvent) => event.preventDefault()}
        onDrop={(event: React.DragEvent) => {
          event.preventDefault();
          addFiles(event.dataTransfer.files);
        }}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0.75,
          py: 4,
          px: 2,
          textAlign: "center",
          borderRadius: theme.borderRadius.sm,
          border: `1.5px dashed ${theme.colors.rule}`,
          bgcolor: theme.colors.surfaceMuted,
          cursor: "pointer",
          "&:hover, &:focus-within": { borderColor: theme.colors.textMuted },
        }}
      >
        <AddPhotoAlternateOutlinedIcon sx={{ fontSize: 30, color: theme.colors.textMuted }} aria-hidden />
        <Typography sx={{ fontWeight: 600 }}>{single ? "Add a cover photo" : "Add photos"}</Typography>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>Drag and drop, or tap to choose. JPG or PNG.</Typography>
        <input
          type="file"
          accept="image/*"
          multiple={!single}
          onChange={(event) => addFiles(event.target.files)}
          style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
        />
      </Box>
      {photos.length > 0 && (
        <Box
          component="ul"
          sx={{ m: 0, mt: 1.5, p: 0, listStyle: "none", display: "grid", gap: 1.25, gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))" }}
        >
          {photos.map((photo, index) => (
            <Box component="li" key={photo.url} sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "14px", overflow: "hidden", bgcolor: theme.colors.imagePlaceholder }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={photo.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              {index === 0 && !single && (
                <Box component="span" sx={{ position: "absolute", left: 8, top: 8, px: 1, py: 0.25, borderRadius: 999, bgcolor: "common.white", fontSize: 12, fontWeight: 600 }}>
                  Cover
                </Box>
              )}
              <IconButton
                size="small"
                aria-label={`Remove ${photo.name}`}
                onClick={() => remove(photo)}
                sx={{ position: "absolute", right: 6, top: 6, bgcolor: "rgba(255,255,255,0.9)", "&:hover": { bgcolor: "common.white" } }}
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export function useSaveNotice() {
  const [message, setMessage] = useState<string | null>(null);
  const notice = (
    <Snackbar
      open={message !== null}
      autoHideDuration={5000}
      onClose={() => setMessage(null)}
      message={message}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    />
  );
  return { notify: setMessage, notice };
}
