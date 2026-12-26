import type { Metadata } from "next"

import { X_HANDLE } from "@/config/site"
import type { Doc } from "@/features/doc/types/document"

export function getDocPageInfo({ slug, metadata }: Doc) {
  const { title, description, image, createdAt, updatedAt } = metadata
  const path = `/blog/${slug}`

  return {
    path,
    title,
    description,
    image: image || `${path}/og.png`,
    published: new Date(createdAt).toISOString(),
    modified: new Date(updatedAt || createdAt).toISOString(),
  }
}

export function getDocMetadata(doc: Doc): Metadata {
  const { path, title, description, image, published, modified } =
    getDocPageInfo(doc)
  const images = { url: image, width: 1200, height: 630, alt: title }

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      type: "article",
      publishedTime: published,
      modifiedTime: modified,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      images,
    },
  }
}
