import { siteConfig } from "@/config/siteConfig";
import { blogPosts } from "@/data/blog";
import { catalogProducts, tileCategories } from "@/data/catalog";
import { referenceProjects } from "@/data/references";
import { companyServices, serviceFaqs, workProcessSteps } from "@/data/services";
import type {
  BlogPost,
  ReferenceGroup,
  ReferenceProject,
  ServiceItem,
  TileCategory,
  TileCategorySlug,
  TileProduct,
} from "@/types/content";

// Asinhroni sloj pristupa podacima (Repository Pattern).
// U Fazi 1 čita iz statičkih tipiziranih modula sa 0ms latencije pri SSG buildu.
// U Fazi 2 ove funkcije se povezuju sa Admin CMS-om / bazom bez ikakve izmene u UI komponentama.

export async function getSiteConfiguration() {
  return siteConfig;
}

export async function getTileCategories(): Promise<TileCategory[]> {
  return tileCategories;
}

export async function getCatalogProducts(category?: TileCategorySlug): Promise<TileProduct[]> {
  if (!category) {
    return catalogProducts;
  }
  return catalogProducts.filter((item) => item.category === category);
}

export async function getFeaturedCatalogProducts(limit = 6): Promise<TileProduct[]> {
  const featured = catalogProducts.filter((item) => item.featured);
  return featured.slice(0, limit);
}

export async function getReferenceProjects(group?: ReferenceGroup): Promise<ReferenceProject[]> {
  if (!group) {
    return referenceProjects;
  }
  return referenceProjects.filter((item) => item.group === group);
}

export async function getFeaturedReferenceProjects(limit = 6): Promise<ReferenceProject[]> {
  const featured = referenceProjects.filter((item) => item.featured);
  return featured.slice(0, limit);
}

export async function getCompanyServices(): Promise<ServiceItem[]> {
  return companyServices;
}

export async function getWorkProcessSteps() {
  return workProcessSteps;
}

export async function getServiceFaqs() {
  return serviceFaqs;
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return blogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return blogPosts.find((post) => post.slug === slug);
}

export async function getRelatedBlogPosts(currentSlug: string, limit = 3): Promise<BlogPost[]> {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, limit);
}
