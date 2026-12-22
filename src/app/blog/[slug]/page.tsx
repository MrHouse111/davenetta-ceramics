import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/repositories/contentRepository";
import { buildBlogPostMetadata } from "@/lib/seo";
import { BlogPostView } from "@/views/BlogPostView";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return buildBlogPostMetadata(
    "sr",
    post.slug,
    post.title.sr,
    post.excerpt.sr,
    post.heroImage
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return <BlogPostView locale="sr" post={post} />;
}
