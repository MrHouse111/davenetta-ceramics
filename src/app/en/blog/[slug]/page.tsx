import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/repositories/contentRepository";
import { buildBlogPostMetadata } from "@/lib/seo";
import { BlogPostView } from "@/views/BlogPostView";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface EnBlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: EnBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return buildBlogPostMetadata(
    "en",
    post.slug,
    post.title.en,
    post.excerpt.en,
    post.heroImage
  );
}

export default async function EnBlogPostPage({ params }: EnBlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return <BlogPostView locale="en" post={post} />;
}
