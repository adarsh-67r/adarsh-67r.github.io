import type { BlogPosting, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_INFO } from "@/config/site"
import { jsonLdBreadcrumbList } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import type { Doc } from "@/features/doc/types/document"

import { getDocPageInfo } from "./doc-metadata"

export function getDocJsonLd(doc: Doc) {
  const { path, title, description, image, published, modified } =
    getDocPageInfo(doc)
  const url = absoluteUrl(path)

  const page: WithContext<BlogPosting> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    headline: title,
    description,
    image: new URL(image, SITE_INFO.url).href,
    url,
    datePublished: published,
    dateModified: modified,
    author: { "@id": JSON_LD_ID.person },
    mainEntityOfPage: url,
    isPartOf: {
      "@type": "Blog",
      "@id": absoluteUrl("/blog"),
      name: "Blog",
      url: absoluteUrl("/blog"),
    },
  }

  const breadcrumbs = jsonLdBreadcrumbList([
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: title, href: path },
  ])

  return { page, breadcrumbs }
}
