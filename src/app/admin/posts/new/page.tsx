import type { Metadata } from "next";
import { PostEditor } from "@features/admin/components/post-editor";

export const metadata: Metadata = { title: "New post" };

export default function NewPost() {
  return <PostEditor />;
}
