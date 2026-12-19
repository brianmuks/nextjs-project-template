import type { Metadata } from "next";
import { PostsList } from "@features/admin/components/posts-list";

export const metadata: Metadata = { title: "Stories & news" };

export default function AdminPosts() {
  return <PostsList />;
}
