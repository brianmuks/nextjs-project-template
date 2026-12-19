import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditor } from "@features/admin/components/post-editor";
import { adminPosts } from "@features/admin/sample-data";

type Props = { params: Promise<{ slug: string }> };

const findPost = (slug: string) => adminPosts.find((post) => post.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  return { title: post ? `Edit ${post.title}` : "Post" };
}

export default async function EditPost({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return <PostEditor post={post} />;
}
