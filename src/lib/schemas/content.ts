import { z } from 'zod';

export const collectionShapeSchema = z.enum(['angle', 'leaf', 'arch', 'circle']);

export const tileCollectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string(),
  alt: z.string(),
  shape: collectionShapeSchema,
  featured: z.boolean().default(false),
  href: z.string(),
});

export const catalogueItemSchema = z.object({
  id: z.string(),
  specTag: z.string(),
  title: z.string(),
  description: z.string(),
  sizeLabel: z.string(),
  href: z.string(),
});

export const blogPostPreviewSchema = z.object({
  id: z.string(),
  category: z.string(),
  date: z.string(),
  title: z.string(),
  image: z.string(),
  alt: z.string(),
  shape: z.enum(['leaf', 'arch']),
  href: z.string(),
});

export type TileCollection = z.infer<typeof tileCollectionSchema>;
export type CatalogueItem = z.infer<typeof catalogueItemSchema>;
export type BlogPostPreview = z.infer<typeof blogPostPreviewSchema>;
